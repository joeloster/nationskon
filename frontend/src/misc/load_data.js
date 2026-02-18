async function load_data({ nation_id, getter, setter, loader }) {
    const res = nation_id !== undefined ? await getter(nation_id) : await getter();

    if (res === undefined) {
        loader && loader(false);
        return;
    }

    if (typeof res == "boolean") {
        setter(res);
        loader && loader(false);
        return;
    }

    if (!res) return;

    setter(res);

    loader && loader(false);
}

export default load_data;
