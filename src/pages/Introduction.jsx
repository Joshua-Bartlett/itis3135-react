
import { useEffect } from "react";
import { Link } from "react-router-dom";

function Introduction() {
    useEffect(() => {
        document.title = "Joshua Bartlett's Jolly Bee | ITIS3135 | Introduction";
    }, []);

    return (
        //div and class for box
        <div className="box2">
            <h2 className="centered">Introduction</h2>

            <h6 className="display-name" style={{ textAlign: "center" }}>
                Joshua 'Jolly' Bartlett | Jolly Bee
            </h6>

            <figure style={{ textAlign: "center" }}>
                <img src="/images/IMG_small0849.jpg" alt="Joshua Bartlett at Machu Picchu" width="300" />
                <figcaption><em>Machu Picchu 2025</em></figcaption>
            </figure>

            <p>My name is Joshua Bartlett and I am 19 years old and currently studying computer science here at UNCC. I enjoy hanging out with friends and family, playing video games, and going to theme parks. I am also a lifeguard for UNCC UREC. I am excited to learn front end web development in this course.</p>

            <p><strong>Personal Background:</strong> Born in New Hampshire. Moved to NC when I was four years old and grew up here.</p>

            <p><strong>Professional Background:</strong> I have been a lifeguard for four years at a pool in my hometown and now the UREC pool here.</p>

            <p><strong>Academic Background:</strong> Computer science major, Sophomore.</p>

            <h3>Primary Work Computer</h3>
            <p>Asus ROG Strix G16.</p>

            <h3>Primary Work Location</h3>
            <p>Atkins Library.</p>

            <h3>Alternate Computer & Location</h3>
            <p>Laptop borrowed from school, used in my dorm room.</p>

            <h3>Courses I'm Taking & Why</h3>
            <ol>
                <li>Courses:
                    <ol>
                        <li><strong>MATH1242 Calculus 2:</strong> Required for my major.</li>
                        <li><strong>ITSC3160 Database Design and Implementation:</strong> Required for my major.</li>
                        <li><strong><Link to="/contract">ITIS3135 Front End Development</Link>:</strong> Required for my major.</li>
                        <li><strong>CTCM2530 Critical Thinking and Communication:</strong> Required gen ed.</li>
                        <li><strong>ITSC2181 Introduction to Computer Systems:</strong> Required for my major.</li>
                    </ol>
                </li>
            </ol>

            <h3>Funny/Interesting Item to Remember Me By</h3>
            <p>I am a big fan of theme parks and roller coasters.</p>

            <blockquote>
                “I am not in danger, Skyler. I am the danger. A guy opens his door and gets shot, and you think that of me? No. I am the one who knocks!”
                <p className="centered"><em>- Walter White (Breaking Bad)</em></p>
            </blockquote>
        </div>
    );
}

export default Introduction;
