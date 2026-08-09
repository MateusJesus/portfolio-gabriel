import { BrowserRouter, Route, Routes } from "react-router"
import Home from "../pages/Home"
import AboutMe from "../pages/AboutMe"
import Header from "../components/Header"
import Projects from "../pages/Projects"
import ProjectDetail from "../components/ProjectDetail"

function Router() {
    return (
        <BrowserRouter>
            <Header />

            <div className="min-h-screen bg-(--color-background) py-25 px-4 sm:px-6 lg:px-8">
                <div className="bg-(--color-background-secondary) p-5 mx-auto max-w-6xl rounded-lg transition-opacity duration-500 ease-in-out">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about-me" element={<AboutMe />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/projects/:slug" element={<ProjectDetail />} />
                    </Routes>
                </div>
            </div>
        </BrowserRouter>
    )
}

export default Router
