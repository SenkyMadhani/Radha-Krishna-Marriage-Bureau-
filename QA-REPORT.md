# Final website V3 — local QA

Chromium automation using the same HTML, CSS, JavaScript and SVG assets inlined for testing. These are simulated viewports, not physical device or cross-browser tests.

- 13 viewport widths passed: 320, 360, 375, 390, 430, 600, 760, 768, 1024, 1280, 1440, 1920, 2560 px.
- No page-wide or membership table horizontal overflow, seven sections, 24 FAQs, one pricing table, loaded brand and hero images, no JavaScript errors during these checks.
- Payment modal opened, showed all three correct fees, generated plan-specific WhatsApp enquiry links, fit each viewport and closed via Escape. Unconfigured payment state exposes no live payment actions.
- Simulated configured mode at 320, 390 and 1440 px: consent gate, exact plan amount in UPI URI, valid reference report preparation, no claim of verified payment, and consent reset on plan change. Non-real test VPA only in disposable browser test; no test credentials in website. No UPI intent was actually launched, no payment made, no WhatsApp message sent.
- Mobile navigation, plan enquiry selection, FAQ category filtering and policy dialog regression checks passed. Existing V2 animations and accessibility styles retained.
- Real merchant QR loading/scanning, actual UPI app launch, payment settlement, production hosting, live email and DNS/HTTPS require operator testing.
