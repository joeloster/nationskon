import { BRAND } from "../../misc/constants.js";
import Mail_icon from "../../icons/Mail_icon.jsx";

function Footer({ observer_ref }) {
	return (
		<div ref={observer_ref} className="flex flex-col gap-4 px-2 pb-6 w-full md:w-2/3">
			<div className="flex items-center gap-4">
				<img src="/logo.png" alt="" className="md:w-16 md:h-16 w-12 h-12" />
				<p className="text-xl text-blue-600 font-semibold">{BRAND}</p>
			</div>
			<div className="flex flex-col gap-2 px-2 text-xs text-gray-500">
				<p>
					Nationskön.se ger inga garantier. I samarbete med nationerna strävar vi efter så goda prognoser som
					möjligt.
				</p>
				<p>
					Stämmer inte prognosen? Rapportera gärna vid aktuellt event. Tillsammans ser vi till att nyttja vår
					tid INNE på nationerna.
				</p>
				<p>Vid övrig kontakt:</p>
				<div className="flex items-center gap-2">
					<Mail_icon size="16" />
					<p>contact@nationskön.se</p>
				</div>
			</div>
		</div>
	);
}

export default Footer;
