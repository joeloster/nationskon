import get_latest_queue_range from "../api/get_latest_queue_range.js";
import get_one_in_one_out from "../api/get_one_in_one_out.js";
import get_nation_type from "../api/get_nation_type.js";

export async function load_nations(setter) {
    const res = await get_all_nations();

    if (!res) return;

    setter(res);
}

export async function load_queue_ranges(nation, setter) {
    const res = await get_latest_queue_range(nation.id);

    if (!res) return;

    setter(res);
}

export async function load_one_in_one_out(nation, setter) {
    const res = await get_one_in_one_out(nation.id);

    if (!res) return;

    setter(res);
}

export async function load_type(nation, setter) {
    const res = await get_nation_type(nation.id);

    if (!res) return;

    setter(res.type);
}

// om jag kan fixa så jag inte måste returnera res.type kan detta abstraheras
