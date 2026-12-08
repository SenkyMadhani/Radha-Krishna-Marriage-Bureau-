# Configuration and handoff

## Content and brand
Edit index.html directly. All important copy is available in initial HTML, including FAQ answers. The website uses one public page and anchor links only. Change the plan prices in the single pricing table, FAQ answers, membership select labels, `pay-plan` options, the `plans` mapping in `assets/js/payment.js` and metadata together. Current contact details are printed in HTML and repeated in `assets/js/config.js`; update both if they change. Update the organization JSON-LD and phone tel: links too. Replace `assets/images/brand.svg` and `favicon.svg` with approved logo files (preserve paths or update HTML). Hero illustration is original generic art, not a client photo or testimonial. For photography, replace the SVG reference with an approved licensed image and update alt text and dimensions. Social preview PNG can be replaced with your approved artwork.

## SEO
Run `python configure-domain.py https://YOUR-DOMAIN` after choosing the actual domain. This writes canonical/OG URL and final sitemap; don't publish the empty template sitemap. SEO ranking is not guaranteed. No fabricated reviews, awards or client metrics. No analytics script by default. If adding analytics, configure consent as appropriate and never transmit enquiry fields to analytics.

## WhatsApp enquiry (default)
Set enquiryMode to 'whatsapp' in assets/js/config.js. Form validates required fields and prepares a message addressed to your WhatsApp number. User must review and send in WhatsApp. The WhatsApp number is international digits only. No server, SMTP or API needed. A fallback link is displayed if a new tab is blocked.

## Optional PHP email enquiry
Requires PHP 8.1+ and hosting with PHP mail() routed to a configured mail transport. The endpoint intentionally refuses requests until configured. It does not contain passwords or hard-coded email credentials. Configure via your host's private environment configuration, not publicly accessible JS or HTML:
- RK_MAIL_TO: recipient email (e.g. heenamadhani3@gmail.com)
- RK_MAIL_FROM: verified sender on your domain (e.g. enquiries@YOUR-DOMAIN)
- RK_RATE_DIR: absolute path to a writable folder OUTSIDE document root, e.g. /home/account/rk-rate-limits (create it, restrict permissions, periodically remove files older than 24 hours)

Ask your host to configure PHP mail delivery via its supported SMTP relay or local mail transport. Do not publish mail credentials. Set `enquiryMode: 'email'` only after confirming this configuration; keep `enquiryEndpoint` relative or same-origin. Endpoint validates JSON, allowed values, phone/email, consent, honeypot, size and five attempts/hour per IP; basic rate limit is not comprehensive bot protection. A failed delivery shows a WhatsApp fallback. A successful response means accepted by mail transport, not guaranteed inbox delivery. SPF/DKIM/DMARC and live delivery tests are hosting-specific. If behind a proxy, configure trusted real IP at the server rather than trusting unvalidated forwarded headers. Check privacy/retention procedures and server logs before enabling.

## Policy and business approval
The legal panels contain draft policy text, not legal advice. Confirm registration identity, membership validity, refund exceptions, applicable taxes, premium service limits, biodata and astrologer charges, grievance contact and personal-data retention/deletion procedures. Review the privacy notice for actual WhatsApp/hosting practices and applicable law. Set verified Facebook URL in config; it is hidden when not configured. Only publish genuine, permissioned success stories if available; no fake testimonials are included.

## Merchant UPI payment (new)

The single-page website now includes a Membership Payment dialog in the membership section. By default it shows the selected price and a WhatsApp enquiry link; it cannot initiate payment. No real or example payable QR code is bundled.

1. Obtain a genuine receiving QR code from your approved merchant UPI provider (for example, Paytm for Business). Confirm the actual business category and bank account terms with the provider. A personal QR is not recommended for regular business payments.
2. Confirm the exact receiving UPI ID and displayed payee name using your merchant app. Save the merchant's unmodified QR image (if using one) at `assets/images/merchant-qr.png` (or .jpg/.webp). Use a reusable receiving QR without a conflicting fixed amount. Ensure it belongs to the same UPI ID/account configured below.
3. Open `assets/js/config.js` and enter the actual values in `upiId`, `upiPayeeName` and `upiQrPath`. For the QR path use the relative filename `assets/images/merchant-qr.png`. An empty QR path is allowed if using the UPI ID and mobile UPI link alone. Leave `paymentsEnabled: false` until everything has been verified and payment policies are approved. Then change it to `true`.
4. Refresh the page and select each of the three plans. Check the recipient, displayed amount, QR and UPI app details independently before approving any real payment. A static QR may require the payer to enter the amount manually. UPI app links are device/browser dependent; use the manual UPI ID or WhatsApp fallback if the app does not open. Live transactions and bank settlements have not been tested by the developer.
5. The user must confirm registration/payment terms before viewing payment actions, review the payee and amount in their UPI app, and manually approve the payment. If the payment is pending, check the transaction status before retrying. The reference form prepares a WhatsApp message; the customer must send it. Do not accept a reference or screenshot alone as proof. Verify the actual credited amount, status and reference in the merchant app or bank account, and check for duplicates before activating membership. No automatic payment verification, server-side order storage, or gateway service is included.
6. Use only public receiving details in config.js. Never enter a UPI PIN, OTP, banking password, API secret, or other private credentials into the website or source code. The operator must validate the actual transaction independently; front-end prices can be modified by visitors.

Before enabling online UPI, confirm your approved business category, policies, fees and payee/QR details. Standard bank-account UPI may have zero transaction fees but merchant terms, instrument charges and optional services can differ.
