function Custom_popup({ nation }) {
    return (
        <div>
            <div className="flex flex-col">
                <p>{nation.name}</p>
                <p>{nation.address}</p>
            </div>
        </div>
    );
}

export default Custom_popup;
