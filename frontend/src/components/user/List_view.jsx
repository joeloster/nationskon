import { useEffect } from "react";
import Loader from "../Loader.jsx";
import Nation_item from "./Nation_item.jsx";
import Footer from "./Footer.jsx";

function List_view({ nations, observer_ref }) {
	useEffect(() => {
		document.body.style.background = "#eff6ff";
	}, []);

	if (nations.length < 1)
		return (
			<div className="flex h-full justify-center items-center">
				<Loader color="#2563eb" size={40} />
			</div>
		);

	return (
		<div className="relative top-18 flex flex-col items-center gap-4 bg-blue-50">
			<div className="flex flex-col items-center gap-4 w-full p-2">
				{nations.map((n) => {
					return (
						<Nation_item
							key={n.id}
							nation={n}
							wrapper_style={"rounded-lg shadow h-auto w-full md:w-2/3 p-2 bg-white text-gray-700"}
						/>
					);
				})}
			</div>

			<Footer observer_ref={observer_ref} />
		</div>
	);
}

export default List_view;
