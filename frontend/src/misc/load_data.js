async function load_data({ nation_id, getter, setter }) {
    const res = nation_id !== undefined ? await getter(nation_id) : await getter();

    if (!res) return;

    setter(res);
}

export default load_data;
