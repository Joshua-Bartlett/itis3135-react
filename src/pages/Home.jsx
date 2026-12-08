import { useEffect } from "react";

function Home() {
    useEffect(() => {
        document.title = "Joshua Bartlett's Jolly Bee | ITIS3135 | Home";
    }, []);

    return (
        <div className="box">
            {/* This div uses the box class to create a centered content area. */}
            <h2>Home</h2>
            <p>Welcome to my ITIS 3135 site!</p>
            <p>This site will contain my course projects and information for Front-End Web Development.</p>
        </div>
    );
}

export default Home;