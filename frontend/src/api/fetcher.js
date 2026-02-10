async function fetcher(endpoint, method, body) {
    try {
        const settings = {
            method: method,
            headers: {
                "Content-Type": "application/json",
            },
        };

        if (body && method !== "GET") {
            settings.body = body;
        }

        const res = await fetch(endpoint, settings);

        if (!res.ok) return false;

        return res.json();
    } catch (error) {
        console.log(error);
        return false;
    }
}

export default fetcher;
