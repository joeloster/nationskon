function generate_password(length) {
    const loop_count = length || 5;

    const parts = [];

    for (let i = 0; i < loop_count; i++) {
        const part = Math.floor(Math.random() * 10);

        parts.push(part.toString());
    }

    return parts.join("");
}

export default generate_password;
