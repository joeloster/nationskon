function Layout({ header, main, center_main = false }) {
	return (
		<div className={`relative h-lvh max-w-svw ${center_main ? "flex flex-col" : ""}`}>
			{header}
			<div className={`h-full w-full ${center_main ? "flex items-center justify-center" : ""}`}>{main}</div>
		</div>
	);
}

export default Layout;
