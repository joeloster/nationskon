async function load_data({ nation_id, event_id, getter, setter, loader }) {
    let res;
    if (nation_id && event_id) {
        res = await getter(nation_id, event_id);
    } else if (nation_id) {
        res = await getter(nation_id);
    } else {
        res = await getter();
    }

    if (res.ok) setter(res.data);

    loader && loader(false);
}

export default load_data;
