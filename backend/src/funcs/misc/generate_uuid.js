function generate_uuid(n) {
    for (let i = 0; i < n; i++) {
        console.log(crypto.randomUUID());
    }
}

generate_uuid(13);
