async function load_data({ nation_id, getter, setter, loader }) {
    const res = nation_id !== undefined ? await getter(nation_id) : await getter();

    if (res.ok) setter(res.data);

    loader && loader(false);
}

export default load_data;
