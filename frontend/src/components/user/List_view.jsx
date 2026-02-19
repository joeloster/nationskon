import Loader from "../Loader.jsx";
import Nation_item from "./Nation_item.jsx";

function List_view({ nations }) {
    console.log("Loggar tom:     " + nations);

    if (nations.length < 1)
        return (
            <div className="flex h-full justify-center items-center">
                <Loader color="#2563eb" size={40} />
            </div>
        );

    return (
        <div className="relative top-20 flex flex-col items-center gap-4 p-4 pb-20">
            {nations.map((n) => {
                return (
                    <Nation_item
                        key={n.id}
                        nation={n}
                        wrapper_style={"rounded-lg shadow border border-gray-100 h-auto w-full md:w-2/3 p-4"}
                    />
                );
            })}
        </div>
    );
}

export default List_view;
