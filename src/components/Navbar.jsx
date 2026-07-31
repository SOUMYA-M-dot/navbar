const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="logo">
                Logo
            </div>
            <div className="nav">
                <ul className="nav-links">
                    <li>Home</li>
                    <li>How it works</li>
                    <li>Features</li>
                    <li>Price</li>
                </ul>

                <button className="create-btn">
                    Create Account
                </button>
            </div>
        </nav>
    );
};

export default Navbar;