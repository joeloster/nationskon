import bcrypt from "bcrypt";

export async function compare_passwords(password, hash) {
    return await bcrypt.compare(password, hash);
}

async function hash_password(password) {
    return await bcrypt.hash(password, 10);
}

async function generate_admin(username, password, nation_id) {
    const hashed = await hash_password(password);

    const admin = {
        id: crypto.randomUUID(),
        username: username,
        password: hashed,
        nation_id: nation_id,
    };

    console.log(admin);
}

// fake admin
generate_admin("joel", "joel123", "ec8c9fbc-b2d3-407c-a39d-8f17ddbd6ff1");
