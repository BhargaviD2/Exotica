// ═══════════════════════════════════════
// EXOTICA SETTINGS — used by the shop page and the admin page
// ═══════════════════════════════════════
window.EXOTICA_CONFIG={
  // The Google Apps Script "Web app" URL (ends in /exec). See SETUP.md, step 5.
  // Leave empty until the Sheet is set up — the shop then works but cannot send orders.
  apiUrl:'https://script.google.com/macros/s/AKfycbyEtvCq2Qp4s_9Xbd1Cp-mLgZFlCdr_pUbG_Dlnv6NWScbeZee90_Dho0Vo6_Po39Ao/exec',

  // Shop phone number (10 digits) — shown to customers; WhatsApp orders go here.
  shopPhone:'9156161815',

  // Shown on the customer's e-receipt (same as the printed bill)
  shopName:'EXOTICA',
  shopTagline:'Fruits & Vegetables',
  shopAddress:'#2 Songbirds Commercial Complex, Bhugaon, Pune 412115',

  // Payment QR on the e-receipt (no amount — the shop tells the customer the bill amount)
  upiId:'9156161815@okbizaxis',
  upiName:'EXOTICA FRUITS & VEGGIES',
  upiQrImage:'images/upi-qr.png',
  upiPayButton:true,   // "Pay with UPI app" button on phones; set false if it gives trouble
};
