import crypto from "crypto";
import bcrypt from "bcrypt";
import readline from "readline";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

async function hash_password(chosen) {
    if (chosen) {
        console.log("This is the password: " + chosen);
        return await bcrypt.hash(chosen, 10);
    }

    const generated = crypto.randomBytes(12).toString("base64");
    console.log("This is the password: " + generated);
    return await bcrypt.hash(generated, 10);
}

rl.question("Skriv lösenord: ", async (input) => {
    const hash = await hash_password(input);

    console.log("This is the hash: " + hash);

    rl.close();
});
