
import admin from "firebase-admin";
import fs from "fs";
const serviceAccount = JSON.parse(
    fs.readFileSync(new URL("./airconsole-2c95b-firebase-adminsdk-fbsvc-984787fbad.json", import.meta.url))
);

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
    databaseURL: "https://airconsole-2c95b-default-rtdb.europe-west1.firebasedatabase.app"
});

export const db = admin.database();
