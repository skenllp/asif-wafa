/* The invitation's details. Edit here; the page fills itself in from this file. */
window.INVITE = {
  bride: "Wafa",
  groom: "Asif",
  brideFull: "Wafa Majeed",
  groomFull: "Mohammed Asif",
  monogram: "WA",

  /* Format: "YYYY-MM-DDTHH:MM:00+04:00". While empty, the countdown and calendar stay hidden. */
  dateTime: "2026-12-25T18:00:00+04:00",

  /* Shown exactly as written */
  timeText: "6:00 pm, after Maghrib",
  venue: "Le Méridien Dubai Hotel & Conference Centre",
  venueShort: "Le Méridien Dubai Hotel & Conference Centre",
  address: "Dubai, UAE",
  mapUrl: "https://share.google/IXztzJCornCKoit46",
  eventName: "Nikah",

  brideParents: "D/o Abdul Majeed Kozhukkal and Rahila Majeed",
  brideHome: "",
  groomParents: "S/o Kurngooden Veetil Maharoof & Ramla Aneekal",
  groomHome: "",

  /* Shown after "With duas" in the footer */
  duasFrom: "",

  /* Google Apps Script Web App URL for RSVP. Deploy Code.gs as Web App and paste the URL here: */
  rsvpScriptUrl: "https://script.google.com/macros/s/AKfycbz4DFneiWlAAROK1EcWbegkxa849On0ax9_rLRBG-KOGZEjGnSvH_QeuA_9FgXIQoFs/exec",

  /* Firebase config for the Guest Book (Firestore). Create a Web App in Firebase Console and paste your config here: */
  /* Firebase config for the Guest Book (Realtime Database): */
  firebase: {
    apiKey: "AIzaSyBV24WHIgc0x87GizWQUE5nYoNbfjdr6rQ",
    authDomain: "wafa-f79fc.firebaseapp.com",
    databaseURL: "https://wafa-f79fc-default-rtdb.firebaseio.com",
    projectId: "wafa-f79fc",
    storageBucket: "wafa-f79fc.firebasestorage.app",
    messagingSenderId: "1016181826236",
    appId: "1:1016181826236:web:2e1ff2fe837a2df917a6b9"
  },
  wishesCollection: "wishes",

  /* Add photos to assets/, e.g. "assets/couple.jpg". Portrait is the arch photo; gallery takes 4. */
  portrait: "assets/img7.jpeg",
  gallery: ["assets/WFP02451_resized.jpg", "assets/WFP02471_resized.jpg", "assets/WFP02765_resized.jpg", "assets/WFP03075_resized.jpg", "assets/WFP03161_resized.jpg", "assets/WFP03504_resized.jpg"]
};
