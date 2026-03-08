import Loader from "../Loader.jsx";
import Nation_item from "./Nation_item.jsx";

function List_view({ nations }) {
    if (nations.length < 1)
        return (
            <div className="flex h-full justify-center items-center">
                <Loader color="#2563eb" size={40} />
            </div>
        );

    return (
        <div className="relative top-18 flex flex-col items-center gap-4 p-2 pb-20 bg-blue-50">
            {nations.map((n) => {
                return (
                    <Nation_item
                        key={n.id}
                        nation={n}
                        wrapper_style={"rounded-lg shadow h-auto w-full md:w-2/3 p-3 bg-white text-gray-700"}
                    />
                );
            })}
        </div>
    );
}

export default List_view;
