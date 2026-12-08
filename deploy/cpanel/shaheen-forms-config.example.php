<?php
/**
 * Secrets for the website's forms on the cPanel host.
 *
 * 1. Copy this file to your cPanel home folder, /home/<user>/ (the folder
 *    that CONTAINS public_html), named exactly:  shaheen-forms-config.php
 *    Same place whether the site is in public_html or in a folder inside it
 *    such as public_html/shaheen.money. Never put it inside public_html.
 * 2. Fill in the values. Leave a value empty ('') to switch that part off.
 * 3. Set the file's permissions to 600 in File Manager.
 *
 * At least one delivery route must be filled (email via Resend, or the
 * webhook), otherwise every submission is refused with "service unavailable".
 * The same names and meanings as the Vercel variables in DEPLOYMENT.md.
 */
return [
    // Email delivery via resend.com (the domain must be verified there).
    'RESEND_API_KEY'       => '',
    'FORMS_EMAIL_TO'       => '',   // the internal inbox that receives submissions
    'FORMS_EMAIL_FROM'     => 'Shaheen Money <forms@shaheen.money>',

    // Webhook delivery, e.g. the Google Sheets Apps Script (DEPLOYMENT.md §3).
    'FORMS_WEBHOOK_URL'    => '',
    'FORMS_WEBHOOK_SECRET' => '',   // same value as the Apps Script property

    // Cloudflare Turnstile secret. Only set it if the site was BUILT with
    // PUBLIC_TURNSTILE_SITE_KEY, or every submission will fail the check.
    'TURNSTILE_SECRET_KEY' => '',
];
