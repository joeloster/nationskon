import Toggle from "./Toggle";

function Nav({ callback, view }) {
    return (
        <div className="absolute bottom-4 z-10 bg-transparent flex justify-center w-full">
            <Toggle callback={callback} view={view} />
        </div>
    );
}

export default Nav;
