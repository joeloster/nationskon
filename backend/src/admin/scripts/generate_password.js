function generate_password() {
	const parts = [];

	for (let i = 0; i < 8; i++) {
		const number_part = Math.floor(Math.random() * 10);

		const alphabetic_part = String.fromCharCode(
			Math.random() < 0.5 ? 97 + Math.floor(Math.random() * 26) : 65 + Math.floor(Math.random() * 26),
		);

		parts.push(Math.random() < 0.5 ? number_part.toString() : alphabetic_part);
	}

	return parts.join("");
}
generate_password();

export default generate_password;
