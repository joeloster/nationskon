function List_icon({ size = "24" }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path stroke="none" d="M0 0h24v24H0z" fill="none" />
            <path d="M7 6h10" />
            <path d="M4 12h16" />
            <path d="M7 12h13" />
            <path d="M7 18h10" />
        </svg>
    );
}

export default List_icon;
