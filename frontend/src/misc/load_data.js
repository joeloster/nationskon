import get_all_nations from "../api/get_all_nations.js";

export async function load_nations(setter) {
    const res = await get_all_nations();

    if (!res) return;

    setter(res);
}

export async function load_data(nation_id, getter, setter) {
    const res = await getter(nation_id);

    if (!res) return;

    setter(res);
}
