import admin from "firebase-admin";
import fs from "fs";

const serviceAccount = JSON.parse(fs.readFileSync('./key.json', 'utf-8'));

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    storageBucket: 'fir-firestore-8fb0b.firebasestorage.app'
});

const db = admin.firestore();
const storage = admin.storage().bucket();

export { admin, db, storage };
