function Header({ children }) {
    return (
        <header>
            <h1>
                src={`${import.meta.env.BASE_URL}images/bee.png`}
                Joshua Bartlett's Jolly Bee | ITIS3135
                src={`${import.meta.env.BASE_URL}images/bee.png`}
            </h1>

            {children}
        </header>
    );
}

export default Header;