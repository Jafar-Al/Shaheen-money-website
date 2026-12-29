# Changelog

Every release of the website, newest first. Each one is a git tag
(`v1.2.0`), so any version can be compared with another, or put back online.

Versions are `major.minor.patch`: a new site is a major version, new or
changed content and design a minor one, and a correction a patch.

## Shaheen Website 3.1 (3.1.2, 2026-12-29)

### Changed

- Shaheen Money is now described everywhere as a global wallet and peer-to-peer
  payment network that offers a global dollar account (a wallet address on
  Stellar, with USDC for payment), in English and Arabic: the homepage headline,
  About, the footer, the FAQ, page descriptions, share images and the PDFs.
- A new, sharper photograph of the founder on About.

## 3.1.1 (2026-12-29)

### Changed

- On About, the talk plays the founder's story only: the player stops where
  the story ends and the still comes back.

## Shaheen Website 3.1 (3.1.0, 2026-12-29)

It follows 1.5.1; corrections from here on are 3.1.1, 3.1.2 and so on.

### Added

- On About, the founder's talk at QUBIC Labs Demo Day, Spring 2025: the video,
  his words from it in English and translated into Arabic, and stills from it.
  Nothing is loaded from YouTube until the visitor presses play.

### Fixed

- On Arabic pages, the email address, the website and the phone number sit
  beside their labels, and the WhatsApp channel has its Arabic name.
- On the media page, the company's name and city are punctuated for each
  language, and the website row is labelled as such.
- Browser-tab titles use one separator, and the Arabic name in Arabic.

## 1.5.1 (2026-12-28)

### Added

- The engraved plume in the footer's corner, at the end of every page.

### Changed

- On About, Accessibility takes Speed's place among the six values and keeps
  the feather with the falcon's head. The falcons are a little larger.
- The founder's section is his photograph and his words, without the longer
  story.

## 1.5.0 (2026-12-28)

### Added

- The blog, in English and Arabic, linked from the footer: what a digital
  dollar is, what sending $200 really costs, who holds your money, how to pick
  up cash, how to spot a scam, and why we work with MoneyGram®. Each post lists
  the sources of its figures and the day they were checked.

### Changed

- On a phone, the map behind the headline names no place. Its lines are a
  little stronger, run to every side, and no longer cross each other.
- Links to the old site's posts lead to the blog.

### Fixed

- The Security page gives the date the US law on digital dollars takes effect,
  18 January 2027.
- In Arabic, on a phone held sideways, the headline no longer runs over the
  falcon.

## 1.4.4 (2026-12-28)

### Fixed

- On a phone, the homepage headline stays in place while the page loads, in
  both languages. On Android the English one took a fourth line until its
  typeface arrived.
- The README and the deployment guide match the site as it is.

### Changed

- The guides are in `docs/`, and files no page uses are gone.
- Vite and cross-spawn are updated to their patched versions.

## 1.4.3 (2026-12-27)

### Fixed

- The cookie policy names only the form the website has: contact.
- The answer about a transfer that goes wrong names the choice the contact form
  really offers.

## 1.4.2 (2026-12-27)

### Fixed

- "What is a digital dollar?" is answered once on the homepage, with the other
  questions, and no longer under the four steps as well.

## 1.4.1 (2026-12-27)

### Fixed

- The note under the fee list speaks for Shaheen's own charges only: partners
  set theirs.

## 1.4.0 (2026-12-27)

### Added

- The ways to add money and to cash out, in one table: cash with MoneyGram,
  card or bank transfer, and USDC, with where each one works.
- The founder's story and photograph on the About page.
- Six values on the About page, one to each feather of the falcon. They take
  the place of the principles, in the company profile as well.
- The cash pickup partner's own fee, on the fee list and beside the $200
  comparison.

### Changed

- The homepage says how Shaheen works once, in "Four steps, one app".
- "Does it work in my country?" now covers cards, bank transfers and USDC.

### Removed

- The cash pickup panel, "From the app to cash in hand" and the network
  section. The link to MoneyGram's list of countries stays, and old links to
  those sections still land.
- The line between Abu Dhabi and Washington, on the map, in the footer and on
  the contact page.

## 1.3.0 (2026-12-27)

### Added

- "Before you open an account": the questions section now starts with who
  holds the money, what a digital dollar is and whether it works in the
  visitor's country, with the first answer open beside the title.
- What sending $200 costs, drawn as two bars: the world average, worked out
  from the World Bank's figure, and Shaheen to Shaheen.

### Changed

- The cost section opens with "Send $200. They get $200." The pitch deck
  carries the same line.
- The words that matter most in the three sentences under the headline are
  set brighter.

### Fixed

- Arabic source lines are set in the site's own Arabic typeface.

## 1.2.1 (2026-12-27)

### Removed

- The last mention of example names and amounts, on the media page.

## 1.2.0 (2026-12-26)

### Added

- A language menu that lists every language the site has, each in its own
  name, in place of the two-way switch. A new language is one entry in the
  registry.
- Cash in as well as cash out, with a link to MoneyGram's live list of
  countries from the network section and the questions.
- Washington DC and Abu Dhabi, shown as places in the footer and on the
  contact page.

### Changed

- The header keeps to the logo, the language and one action on every screen.
  About and Contact are linked from the footer.
- The hero's falcon is smaller and lands on Abu Dhabi. Its routes and the
  lines to the capitals start there, and Washington's is as strong as a
  route's.
- What the account does, under the headline, is one run of text.
- The network's globe is night again, its routes in signal.
- MoneyGram carries its registered sign on every mention.
- Financial wording in place of the remaining banking terms.

### Restored

- The Shaheen and MoneyGram seal in the cash out section.

### Removed

- The caption under the app's screens.

## 1.1.0 (2026-12-24)

### Added

- Privacy policy v3.0.
- Capitals around the falcon in the hero, named in the page's language and
  laid out clear of the words on every screen size.

### Changed

- The site speaks to personal accounts: one secure, global digital dollar
  account.
- New copy for the network section (send, receive, cash out) and a rewritten
  contact page.
- Partner logos are sharp at every screen density, and the homepage shows
  fewer, smaller MoneyGram logos.
- The company profile and the pitch deck are reprinted.

### Removed

- The business page, the connector program and the blog. `/business` and
  `/connectors` redirect to the homepage.

## 1.0.0 (2026-12-07)

The first release, in English and Arabic: the homepage with the MoneyGram
cash pickup and the Powered by strip (Stellar, MoneyGram, OwlPay), the app's
screens, the company profile and pitch deck, the forms, and the operations
console.
