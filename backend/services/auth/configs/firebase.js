// import { cert, initializeApp } from "firebase-admin/app";
// import serviceAccount from "../serviceAccountKey.json"
// with { type: "json" }
// export const app = initializeApp({
//     credential: cert(serviceAccount),
// })

import { cert, initializeApp } from "firebase-admin/app";
import { existsSync, readFileSync } from "node:fs";

// Render mounts secret files in /etc/secrets; locally the key sits in the auth folder
const renderPath = "/etc/secrets/serviceAccountKey.json"
const keyPath = existsSync(renderPath) ?
    renderPath :
    new URL("../serviceAccountKey.json",
        import.meta.url)

const serviceAccount = JSON.parse(readFileSync(keyPath, "utf8"))

export const app = initializeApp({
    credential: cert(serviceAccount),
})