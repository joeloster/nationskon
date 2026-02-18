import Nation_item from "./Nation_item.jsx";

function List_view({ nations }) {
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
