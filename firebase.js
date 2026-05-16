// ============================================================
//  Firebase Configuration — First Air Website
//  يعمل بدون أي سيرفر (file:// & hosting)
// ============================================================

const firebaseConfig = {
    apiKey:            "AIzaSyBHTNbPyUos-X4RY22SW6nmG4a2n8-w6SU",
    authDomain:        "frist-air.firebaseapp.com",
    projectId:         "frist-air",
    storageBucket:     "frist-air.firebasestorage.app",
    messagingSenderId: "1045017248653",
    appId:             "1:1045017248653:web:64d271a3d36de3b92ff3c4",
    measurementId:     "G-SP83ZTSPMS"
};

// تهيئة Firebase (Compat mode — no import needed)
if (!firebase.apps.length) {
    firebase.initializeApp(firebaseConfig);
}

const _db   = firebase.firestore();
const _auth = firebase.auth();

// اسم الوثيقة في Firestore
const SITE_DOC_REF = _db.collection("site").doc("content");

// ============================================================
//  حفظ البيانات إلى Firestore + LocalStorage
// ============================================================
async function saveData(data) {
    localStorage.setItem("firstAirData", JSON.stringify(data));
    try {
        await SITE_DOC_REF.set(data);
        console.log("✅ تم الحفظ على Firebase بنجاح.");
        return { success: true };
    } catch (err) {
        console.warn("⚠️ تعذّر الحفظ على Firebase. تم الحفظ محلياً فقط.", err);
        return { success: false, error: err };
    }
}

// ============================================================
//  تحميل البيانات من Firestore (مع fallback على LocalStorage)
// ============================================================
async function loadData() {
    try {
        const snap = await SITE_DOC_REF.get();
        if (snap.exists) {
            const data = snap.data();
            localStorage.setItem("firstAirData", JSON.stringify(data));
            console.log("✅ تم تحميل البيانات من Firebase.");
            return data;
        }
    } catch (err) {
        console.warn("⚠️ تعذّر الاتصال بـ Firebase. جارٍ استخدام البيانات المحلية.", err);
    }
    const local = localStorage.getItem("firstAirData");
    return local ? JSON.parse(local) : null;
}
