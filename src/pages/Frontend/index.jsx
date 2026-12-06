import { Routes, Route } from "react-router-dom"
import Header from "@/components/Header"
import Home from "./Home"
import About from "./About"
import Articles from "./Articles"
import Media from "./Media"
import Mindmap from "./Mindmap"
import Social from "./Social"
import Contact from "./Contact"
import Footer from "@/components/Footer"

const Frontend = () => {
    return (
        <>
            <Header />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/articles" element={<Articles />} />
                    <Route path="/media" element={<Media />} />
                    <Route path="/mindmap" element={<Mindmap />} />
                    <Route path="/social" element={<Social />} />
                    <Route path="/contact" element={<Contact />} />
                </Routes>
            <Footer />
        </>
    )
}

export default Frontend