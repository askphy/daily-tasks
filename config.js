/* =====================================================================
   MY DAILY ACTIVITY MANAGER – SETTINGS FILE
   This is the ONLY file you need to edit.
   ---------------------------------------------------------------------
   1. Cloud sync (phone + desktop share the same records):
      Paste the firebaseConfig values from your Firebase project
      (Firebase console > Project settings > Your apps > SDK setup and
      configuration > Config) between the { } below.
      Leave it as  firebase: null  to keep records only on this device.
   2. appUrl: the address where you open the app (used in reminders).
   ===================================================================== */
window.APP_CONFIG = {
  firebase: null,
  /* Example – replace with your own values:
  firebase: {
    apiKey: "AIza...",
    authDomain: "my-activity-xxxx.firebaseapp.com",
    projectId: "my-activity-xxxx",
    storageBucket: "my-activity-xxxx.firebasestorage.app",
    messagingSenderId: "1234567890",
    appId: "1:1234567890:web:abcdef123456"
  },
  */
  appUrl: "https://tasks.yourdomain.com",
  allowGoogleSignIn: true
};
