function Layout({ header, main }) {
    return (
        <div className="relative h-svh md:h-screen">
            {header}
            <div className="h-full">{main}</div>
        </div>
    );
}

export default Layout;
