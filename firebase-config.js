window.FIREBASE_CONFIG = null;
window.SMS_PROVIDER = "twilio";

// Replace these with your own values to enable real OTP delivery.
// For Firebase phone auth, fill the Firebase web config below.
// window.FIREBASE_CONFIG = {
//   apiKey: "YOUR_API_KEY",
//   authDomain: "YOUR_PROJECT.firebaseapp.com",
//   projectId: "YOUR_PROJECT_ID",
//   storageBucket: "YOUR_PROJECT_ID.appspot.com",
//   messagingSenderId: "YOUR_SENDER_ID",
//   appId: "YOUR_APP_ID"
// };

// For Twilio SMS, create a backend endpoint that sends SMS and verify the code there.
// Example endpoint shape:
// POST /api/send-otp
// { "phone": "+15551234567" }
//
// POST /api/verify-otp
// { "phone": "+15551234567", "code": "123456" }
