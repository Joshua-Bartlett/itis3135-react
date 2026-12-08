function Header({ children }) {
    return (
        <header>
            <h1>
                <img src="/images/bee.png" alt="Bee" style={{ maxWidth: "100px" }} />
                Joshua Bartlett's Jolly Bee | ITIS3135
                <img src="/images/bee.png" alt="Bee" style={{ maxWidth: "100px" }} />
            </h1>

            {children}
        </header>
    );
}

export default Header;