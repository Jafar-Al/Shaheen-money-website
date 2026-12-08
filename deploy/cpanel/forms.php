<?php
/**
 * Form endpoints for the cPanel host: /api/forms/contact and
 * /api/forms/business (routed here by .htaccess with ?kind=).
 *
 * A port of src/lib/forms/{handler,schema,rate-limit,deliver}.ts. Keep the two
 * in step: same order of checks, same field rules, same error codes, same
 * responses, so the page script (src/scripts/forms.ts) cannot tell them apart.
 *
 * Order: method → size → origin → rate limit → parse → bot checks →
 * Turnstile → strict validation → delivery. A bot tripping the honeypot gets
 * the same success a person does. Submissions are never logged.
 *
 * Secrets live in shaheen-forms-config.php ONE LEVEL ABOVE public_html, never
 * in the web root. See deploy/cpanel/shaheen-forms-config.example.php.
 *
 * PHP 7.4+ (no newer syntax), with the curl or allow_url_fopen extension.
 */

declare(strict_types=1);

const MAX_BODY_BYTES = 16384;
const MIN_FILL_MS = 2500;
const RATE_LIMIT = 5;
const RATE_WINDOW_SECONDS = 600;
const PHONE = '/^\+?[0-9][0-9\s\-().]{6,19}$/u';
const EMAIL = '/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/u';

$kind = isset($_GET['kind']) ? (string) $_GET['kind'] : '';
if ($kind !== 'contact' && $kind !== 'business') {
    http_response_code(404);
    exit;
}

$wantsJson = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;
$locale = 'en';

/** Uniform reply: JSON for the page script, a 303 to a static page without JS. */
function reply(int $status, array $body): void
{
    global $wantsJson, $locale, $kind;
    header('Cache-Control: no-store');
    if ($wantsJson) {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    } else {
        $success = $kind === 'business' ? '/business/apply/received' : '/contact/sent';
        $target = '/' . $locale . (!empty($body['ok']) ? $success : '/form-error');
        http_response_code(303);
        header('Location: ' . $target);
    }
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    exit;
}

if ((int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > MAX_BODY_BYTES) reply(413, ['ok' => false]);

// Same-origin only: Astro's checkOrigin for form posts, Fetch Metadata for fetch().
$host = strtolower($_SERVER['HTTP_HOST'] ?? '');
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && strtolower((string) parse_url($origin, PHP_URL_HOST)) !== preg_replace('/:\d+$/', '', $host)) {
    reply(403, ['ok' => false]);
}
if (($_SERVER['HTTP_SEC_FETCH_SITE'] ?? '') === 'cross-site') reply(403, ['ok' => false]);

$config = load_config();
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
if (!allow($kind, $ip)) reply(429, ['ok' => false]);

$type = strtolower($_SERVER['CONTENT_TYPE'] ?? '');
if (strpos($type, 'multipart/form-data') === false && strpos($type, 'application/x-www-form-urlencoded') === false) {
    reply(400, ['ok' => false]);
}
if (!empty($_FILES)) reply(400, ['ok' => false]); // no uploads accepted

$raw = [];
foreach ($_POST as $key => $value) {
    if (!is_string($value)) reply(400, ['ok' => false]); // arrays (name[]) are tampering
    $raw[(string) $key] = $value;
}
if (($raw['locale'] ?? '') === 'ar') $locale = 'ar';

$website = $raw['website'] ?? '';
$ts = $raw['ts'] ?? '';
$token = $raw['cf-turnstile-response'] ?? '';
unset($raw['website'], $raw['ts'], $raw['cf-turnstile-response']);

// Cheap bot filters: honeypot filled, or submitted faster than a person can.
if ($website !== '' || ($ts !== '' && (microtime(true) * 1000) - (float) $ts < MIN_FILL_MS)) {
    reply(200, ['ok' => true]);
}

if (!empty($config['TURNSTILE_SECRET_KEY'])) {
    if (!verify_turnstile($config['TURNSTILE_SECRET_KEY'], $token, $ip)) reply(400, ['ok' => false]);
}

[$data, $errors, $tampered] = validate($kind, $raw);
if ($tampered) reply(400, ['ok' => false]);
if ($errors) reply(422, ['ok' => false, 'errors' => $errors]);

$result = deliver($kind, $data, $config);
if ($result === 'unconfigured') reply(503, ['ok' => false]);
if ($result === 'failed') reply(502, ['ok' => false]);
reply(200, ['ok' => true]);

// ── Schema (src/lib/forms/schema.ts) ───────────────────────────────────────

function fields(string $kind): array
{
    $email = ['email'];
    if ($kind === 'contact') {
        return [
            'locale' => ['enum', ['en', 'ar']],
            'topic' => ['enum', ['support', 'partnership', 'press', 'other']],
            'name' => ['required', 120],
            'email' => $email,
            'message' => ['required', 3000],
            'consent' => ['enum', ['yes']],
        ];
    }
    return [
        'locale' => ['enum', ['en', 'ar']],
        'name' => ['required', 120],
        'business' => ['required', 160],
        'type' => ['enum', ['grocery', 'pharmacy', 'phone', 'exchange', 'bank', 'wallet', 'psp', 'employer', 'merchant', 'other']],
        'country' => ['required', 80],
        'city' => ['required', 80],
        'phone' => ['phone'],
        'email' => ['optional_email'],
        'message' => ['optional', 1000],
        'consent' => ['enum', ['yes']],
    ];
}

/** @return array{0: array, 1: array, 2: bool} data, errors, tampered */
function validate(string $kind, array $raw): array
{
    $spec = fields($kind);
    foreach (array_keys($raw) as $key) {
        if (!array_key_exists($key, $spec)) return [[], [], true]; // unknown field
    }
    $data = [];
    $errors = [];
    foreach ($spec as $name => $rule) {
        $present = array_key_exists($name, $raw);
        $value = $present ? trim($raw[$name]) : '';
        $len = mb_strlen($value, 'UTF-8');
        $error = null;
        switch ($rule[0]) {
            case 'enum':
                // z.enum / z.literal take the value as sent, untrimmed.
                if (!$present || !in_array($raw[$name], $rule[1], true)) $error = 'required';
                else $value = $raw[$name];
                break;
            case 'required':
                if ($len < 1) $error = 'required';
                elseif ($len > $rule[1]) $error = 'too_long';
                break;
            case 'optional':
                if ($len > $rule[1]) $error = 'too_long';
                break;
            case 'phone':
                if ($len < 1) $error = 'required';
                elseif (!preg_match(PHONE, $value)) $error = 'phone';
                break;
            case 'optional_email':
                // Business applications: email is optional, but checked when given.
                if ($len > 254) $error = 'too_long';
                elseif ($len > 0 && !preg_match(EMAIL, $value)) $error = 'email';
                break;
            case 'email':
                if ($len < 1) $error = 'required';
                elseif ($len > 254) $error = 'too_long';
                elseif (!preg_match(EMAIL, $value)) $error = 'email';
                break;
        }
        if ($error !== null) {
            $errors[$name] = $error;
            continue;
        }
        if (($rule[0] === 'optional' || $rule[0] === 'optional_email') && $value === '') continue; // omitted, as zod does
        $data[$name] = $value;
    }
    return [$data, $errors, false];
}

// ── Config, rate limit, outbound HTTP ──────────────────────────────────────

function load_config(): array
{
    $keys = ['TURNSTILE_SECRET_KEY', 'RESEND_API_KEY', 'FORMS_EMAIL_TO', 'FORMS_EMAIL_FROM', 'FORMS_WEBHOOK_URL', 'FORMS_WEBHOOK_SECRET'];
    // The settings live in the cPanel home folder, outside the web root. The
    // site may be served from public_html itself (main domain) or from a
    // folder inside it such as public_html/shaheen.money (addon domain), so
    // walk up from the web root to the first folder not inside public_html.
    $dir = (string) ($_SERVER['DOCUMENT_ROOT'] ?? '');
    if ($dir === '') $dir = dirname(__DIR__, 2);
    $file = '';
    for ($i = 0; $i < 4; $i++) {
        $dir = dirname($dir);
        if (preg_match('#/public_html(/|$)#', $dir)) continue; // still web-served
        $file = $dir . '/shaheen-forms-config.php';
        break;
    }
    $fromFile = ($file !== '' && is_readable($file)) ? include $file : [];
    $config = [];
    foreach ($keys as $key) {
        $value = is_array($fromFile) && isset($fromFile[$key]) ? (string) $fromFile[$key] : (string) getenv($key);
        $config[$key] = trim($value);
    }
    return $config;
}

/** Fixed window, 5 per 10 minutes per client and form. IPs are hashed. */
function allow(string $bucket, string $ip): bool
{
    $dir = sys_get_temp_dir() . '/shaheen-forms-rl';
    if (!is_dir($dir) && !@mkdir($dir, 0700, true) && !is_dir($dir)) return true; // fail open, as the TS does
    $file = $dir . '/' . $bucket . '-' . substr(hash('sha256', $ip), 0, 24);
    $fh = @fopen($file, 'c+');
    if ($fh === false) return true;
    flock($fh, LOCK_EX);
    $now = time();
    $entry = json_decode((string) stream_get_contents($fh), true);
    if (!is_array($entry) || ($entry['resetAt'] ?? 0) <= $now) $entry = ['count' => 0, 'resetAt' => $now + RATE_WINDOW_SECONDS];
    $entry['count'] += 1;
    ftruncate($fh, 0);
    rewind($fh);
    fwrite($fh, (string) json_encode($entry));
    flock($fh, LOCK_UN);
    fclose($fh);
    // Old windows are swept now and then so the folder cannot grow forever.
    if (mt_rand(1, 50) === 1) {
        foreach ((array) glob($dir . '/*') as $old) {
            if (is_string($old) && @filemtime($old) < $now - RATE_WINDOW_SECONDS) @unlink($old);
        }
    }
    return $entry['count'] <= RATE_LIMIT;
}

/** POST and report whether the reply was 2xx. */
function post(string $url, array $headers, string $body, int $timeout): ?array
{
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [
            CURLOPT_POST => true,
            CURLOPT_POSTFIELDS => $body,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_TIMEOUT => $timeout,
            CURLOPT_FOLLOWLOCATION => true, // Apps Script answers with a redirect
            CURLOPT_POSTREDIR => 0,
        ]);
        $response = curl_exec($ch);
        $status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
        curl_close($ch);
        if ($response === false) return null;
        return ['status' => $status, 'body' => (string) $response];
    }
    $context = stream_context_create(['http' => [
        'method' => 'POST',
        'header' => implode("\r\n", $headers),
        'content' => $body,
        'timeout' => $timeout,
        'ignore_errors' => true,
    ]]);
    $response = @file_get_contents($url, false, $context);
    if ($response === false) return null;
    $status = 0;
    foreach ($http_response_header ?? [] as $line) {
        if (preg_match('#^HTTP/\S+\s+(\d{3})#', $line, $m)) $status = (int) $m[1];
    }
    return ['status' => $status, 'body' => $response];
}

function ok(?array $response): bool
{
    return $response !== null && $response['status'] >= 200 && $response['status'] < 300;
}

function verify_turnstile(string $secret, string $token, string $ip): bool
{
    if ($token === '') return false;
    $response = post(
        'https://challenges.cloudflare.com/turnstile/v0/siteverify',
        ['Content-Type: application/x-www-form-urlencoded'],
        http_build_query(['secret' => $secret, 'response' => $token, 'remoteip' => $ip]),
        5
    );
    if (!ok($response)) return false;
    $result = json_decode($response['body'], true);
    return is_array($result) && ($result['success'] ?? false) === true;
}

// ── Delivery (src/lib/forms/deliver.ts) ───────────────────────────────────

function deliver(string $kind, array $data, array $config): string
{
    $submittedAt = (new DateTime('now', new DateTimeZone('UTC')))->format('Y-m-d\TH:i:s.v\Z');
    $attempted = false;
    $delivered = false;
    $json = JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE;

    if ($config['FORMS_WEBHOOK_URL'] !== '') {
        $attempted = true;
        $body = (string) json_encode(['kind' => $kind, 'submittedAt' => $submittedAt, 'data' => $data], $json);
        $timestamp = (string) time();
        $headers = ['Content-Type: application/json', 'X-Shaheen-Timestamp: ' . $timestamp];
        if ($config['FORMS_WEBHOOK_SECRET'] !== '') {
            $headers[] = 'X-Shaheen-Signature: sha256=' . hash_hmac('sha256', $timestamp . '.' . $body, $config['FORMS_WEBHOOK_SECRET']);
        }
        if (ok(post($config['FORMS_WEBHOOK_URL'], $headers, $body, 8))) $delivered = true;
    }

    if ($config['RESEND_API_KEY'] !== '' && $config['FORMS_EMAIL_TO'] !== '' && $config['FORMS_EMAIL_FROM'] !== '') {
        $attempted = true;
        $subject = $kind === 'business'
            ? 'New business application (' . ($data['type'] ?? 'unspecified') . ')'
            : 'Contact form: ' . ($data['topic'] ?? 'message');
        $text = '';
        foreach ($data as $k => $v) $text .= $k . ': ' . $v . "\n";
        $email = [
            'from' => $config['FORMS_EMAIL_FROM'],
            'to' => [$config['FORMS_EMAIL_TO']],
            'subject' => '[shaheen.money] ' . $subject,
            'text' => rtrim($text, "\n") . "\n\nsubmitted: " . $submittedAt,
        ];
        if (!empty($data['email'])) $email['reply_to'] = $data['email'];
        $headers = ['Authorization: Bearer ' . $config['RESEND_API_KEY'], 'Content-Type: application/json'];
        if (ok(post('https://api.resend.com/emails', $headers, (string) json_encode($email, $json), 8))) $delivered = true;
    }

    if (!$attempted) {
        error_log("[forms] $kind rejected: no delivery sink configured");
        return 'unconfigured';
    }
    if (!$delivered) error_log("[forms] $kind delivery failed on every sink");
    return $delivered ? 'ok' : 'failed';
}
