function User_layout({ header, main }) {
    return (
        <div className="relative h-svh">
            {header}
            <div className="h-full">{main}</div>
        </div>
    );
}

export default User_layout;
