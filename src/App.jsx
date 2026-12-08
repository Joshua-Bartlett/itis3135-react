
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Introduction from "./pages/Introduction";
import Contract from "./pages/Contract";
import About from "./pages/About";


function App() {
    return (
        <>
            <Header>
    <Navbar />
</Header>
<main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/introduction" element={<Introduction />} />
                    <Route path="/contract" element={<Contract />} />
                    <Route path="/about" element={<About />} />
                </Routes>
            </main>

            <Footer />
        </>
    );
}

export default App;
