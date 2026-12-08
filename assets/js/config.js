/* Edit these settings before publication. No secrets belong in this file. */
window.RK_CONFIG = Object.freeze({
  whatsappNumber: '918355885286',
  email: 'heenamadhani3@gmail.com',
  facebookUrl: '', // Enter the verified business Facebook URL, or leave empty.
  enquiryMode: 'whatsapp', // 'whatsapp' works on static hosting; 'email' requires backend setup.
  enquiryEndpoint: 'backend/enquiry.php',
  // Enable only after verifying the official receiving merchant QR, UPI ID and business approval.
  paymentsEnabled: false,
  upiId: '', // exact verified merchant receiving VPA, e.g. from your Paytm Business app
  upiPayeeName: '', // exact verified recipient name
  upiQrPath: '' // optional local image path, e.g. assets/images/merchant-qr.png; no fake QR included

});
