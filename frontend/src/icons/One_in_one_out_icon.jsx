function One_in_one_out_icon({ size = "24" }) {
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
            <path d="M21 17l-18 0" />
            <path d="M6 10l-3 -3l3 -3" />
            <path d="M3 7l18 0" />
            <path d="M18 20l3 -3l-3 -3" />
        </svg>
    );
}

export default One_in_one_out_icon;
