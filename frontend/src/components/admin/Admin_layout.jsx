function Admin_layout({ header, main }) {
    return (
        <div className="h-svh flex flex-col">
            {header}
            <div className="h-full w-full flex items-center justify-center">{main}</div>
        </div>
    );
}

export default Admin_layout;
