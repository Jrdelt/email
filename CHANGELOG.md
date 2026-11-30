# Changelog

Versions are the ones in `extension/package.json`, which is the version each browser store shows.

## 0.2.0 (2026-11-30)

### New

- **Yahoo Mail and Proton Mail** are supported (`mail.yahoo.com`, `mail.proton.me`). Browsers ask existing users to approve the two new sites after the update.
- **Strict Local Mode:** a switch in the popup that turns off every domain lookup, so the extension makes zero network requests. IT admins can lock it on with a managed policy. Turning it on deletes cached lookups.
- **Clear all local data** in the popup.
- **Form submissions are checked like link clicks.** A form in an email that sends your answers to a risky site opens the warning page first, also when you press Enter.
- **Gmail inbox list:** file buttons of emails you have not opened no longer open the file directly.
- **Firefox:** the package declares what data the extension sends (`data_collection_permissions`).

### Privacy

- **The spam-list (URIBL) check and its Google Public DNS (`dns.google`) fallback are removed.** The only services contacted now are IANA and registry RDAP (with `rdap.org` as fallback) and `cloudflare-dns.com`, and only with a bare domain such as `example.com`.
- Private and intranet names (`.lan`, `.corp`, `.local`, `.internal`, `.mail`, ...) are never looked up.
- Sites on free hosting services are never looked up; the warning page names the site instead.
- Local false-positive notes no longer keep attachment file names, IPv6 addresses, or shortener and relay domains.
- The content script is loaded only in the frames that need it.

### Detection

- Link disguises: text hidden with CSS, pushed off-screen, clipped away, or added by CSS `::before` / `::after`; right-to-left overrides; invisible characters; look-alike letters and dots.
- More redirect services are unwrapped to the real destination: Google (search, country domains, AMP), Bing, Microsoft Safe Links, Proofpoint, Barracuda and Cisco.
- Sender look-alikes: combined names (`paypal-secure`), a brand's domain used as a subdomain, swapped letters, and brand names written in the brand's own spelling (`PayPal`, `DocuSign`).
- More risky attachment types, checked on the full file name.
- More cloud-storage and shortener hosts; archive download links go to the warning page.
- A sender's own domain on its email service's click tracker is no longer counted as a mismatch (fewer false alarms).

### Safety fixes

- A `<form>` inside an email could hide the email from scanning and locking (DOM clobbering). Fixed.
- Emails that are too large to check completely (more than 20 messages, more than 1,000 links) are locked and say so, instead of being skipped. Filler text or decoy markup can no longer hide the real content.
- Links and attachments stay locked when the page changes them after the scan, when the extension is updated while a tab is open, and when a click is held during the first scan.
- SVG links (`<use>`, animated `href`) and forms that download `data:` / `blob:` files are locked too.
- The sender is never read from a display name, subject, attachment name or the message body.
- "Always trust sender" keeps attachments locked where the webmail does not show whether a sender was verified (everything except Gmail with an English interface).
- iCloud Mail: header cards and message frames are paired with a one-time token and SHA-256 signatures.
- Warning page: shows the real destination, cannot be reordered by right-to-left characters, and "Open anyway" keeps your organisation's link protection in the path.
- Development tooling updated; `npm audit` reports 0 vulnerabilities.

### Known limits

See [docs/threat-model.md](docs/threat-model.md): image-only emails, links that open an app (`search-ms:`, `ms-word:`), and text hidden by colour are not detected.

## 0.1.0 (2026-11-23)

First Chrome Web Store package: local phishing checks for Gmail, Outlook on the web and iCloud Mail; attachments from untrusted emails locked; click-time link check with a warning and recovery page; domain lookups (RDAP, DNS, and the spam-list check that 0.2.0 removed).
