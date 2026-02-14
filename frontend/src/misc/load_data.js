import get_all_nations from "../api/get_all_nations.js";
import get_nation from "../api/get_nation.js";

export async function load_nations(setter) {
    const res = await get_all_nations();

    if (!res) return;

    setter(res);
}

export async function load_nation(setter) {
    const res = await get_nation();

    if (!res) return;

    setter(res);
}

export async function load_data(nation_id, getter, setter) {
    const res = await getter(nation_id);

    if (!res) return;

    setter(res);
}
