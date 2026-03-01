import crypto from "crypto";
import bcrypt from "bcrypt";

async function hash_password(password) {
    if (password) {
        console.log("This is the password: " + password);
        return await bcrypt.hash(password, 10);
    }

    const pass = crypto.randomBytes(12).toString("base64");
    console.log("This is the password: " + pass);
    return await bcrypt.hash(pass, 10);
}

const hash = await hash_password("lunds123");

console.log("This is the hashed password: " + hash);
