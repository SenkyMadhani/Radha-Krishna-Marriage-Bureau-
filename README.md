# Radha Krishna Marriage Bureau — single-page website

Complete static HTML/CSS/JS site. No Node.js, npm, database, build process, subscriptions or internet-hosted design dependencies. Original SVG wedding illustration and custom RK lettermark are included; replace with your approved logo/photo if desired. System serif and sans-serif fonts are used, rather than downloading proprietary fonts.

## Run in VS Code (Windows)
1. Extract the ZIP. Open the `radha-krishna-website` folder in VS Code (File > Open Folder).
2. Open Terminal > New Terminal. Run `python -m http.server 5500` (or `py -m http.server 5500`).
3. Open http://localhost:5500 in your browser. Alternatively, install the Live Server extension and right-click `index.html` > Open with Live Server.
4. Edit `index.html` to change text; update membership prices in both HTML and `assets/js/payment.js` if needed, `assets/css/style.css` for colours and layouts, `assets/js/config.js` for enquiry settings, and refresh the page.
5. Stop the local server with Ctrl+C.

## What works immediately
Sticky navbar and active section indicator, mobile navigation, smooth same-page navigation, scroll reveals, hover and dialog animations, responsive pricing table, 24 FAQ accordions and category filters, policy dialogs, preselected membership enquiry, click to call/email, WhatsApp enquiry preparation, accessibility and reduced-motion support. Form opens a prepared WhatsApp message: the visitor must press Send in WhatsApp. No submission is claimed until actually sent. No personal information is stored by the static site. The Membership Payment dialog supports configurable merchant UPI and an optional QR image. Payment is disabled until verified details are supplied. Payment references are prepared for WhatsApp; manual verification is required. See CONFIGURATION.md.

## Before publishing
- Read CONFIGURATION.md. Confirm the contact information, membership terms, non-refund exceptions, service scope, policy details and Facebook URL. Policy text is a draft and must be reviewed before publication.
- Run `python configure-domain.py https://YOUR-ACTUAL-DOMAIN` to generate canonical URL, social URL, robots sitemap reference and sitemap.
- Upload `index.html`, `assets/`, `favicon.svg`, `robots.txt`, `sitemap.xml` and (optionally) `.htaccess` into the domain's document root, typically public_html. Keep this README and configuration script local. Upload `backend/` only if using the optional PHP email mode.
- Enable HTTPS with your hosting provider. Confirm DNS points to the hosting service. Test WhatsApp, mobile navigation, enquiry flow and policies on your actual domain. Verify Search Console and submit sitemap.xml.
- Static hosting works immediately with WhatsApp mode. Email mode requires PHP 8.1+, a configured mail transport (provider SMTP relay or sendmail), environment variables and a private writable rate-limit folder. It has not been tested with your live mail provider. See CONFIGURATION.md.

## Structure
- index.html — all seven sections, full content, legal dialogs, SEO metadata
- assets/css/style.css — responsive design, animations, design tokens
- assets/js/main.js — interactivity and form logic
- assets/js/config.js — public contact/enquiry/payment settings
- assets/js/payment.js — membership payment modal, UPI intent and WhatsApp reference reporting
- assets/images/ — original hero artwork, custom RK lettermark and social preview
- backend/enquiry.php — optional validated/rate-limited email endpoint
- robots.txt, sitemap.xml, configure-domain.py — SEO deployment setup
- QA-REPORT.md — local browser test results
