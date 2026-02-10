function Header() {
    return (
        // sticky top-0
        <div className="flex justify-between items-center absolute top-0 bg-transparent z-10 p-4">
            <p className="text-3xl text-blue-600 font-bold">Nationskön.se</p>
        </div>
    );
}

export default Header;
