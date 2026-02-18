function Layout({ header, main }) {
    return (
        <div className="relative h-svh font-mono">
            {header}
            <div className="h-full">{main}</div>
        </div>
    );
}

export default Layout;
