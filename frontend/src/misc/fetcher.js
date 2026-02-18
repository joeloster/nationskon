async function fetcher(endpoint, method = "GET", body) {
    try {
        const settings = {
            method: method,
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include",
        };

        if (body && method !== "GET") {
            settings.body = JSON.stringify(body);
        }

        const res = await fetch(endpoint, settings);

        if (!res.ok) throw new Error();

        return res.json();
    } catch (error) {
        console.log(error);
        return false;
    }
}

export default fetcher;
