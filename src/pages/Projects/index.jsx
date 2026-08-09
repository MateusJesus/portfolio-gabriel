import { useLocation, useSearchParams } from "react-router-dom"
import { projects } from "../../db/db-projects.json"
import ListProjects from "../../components/ListProjects"
import { useState } from "react"
import ProjectDetail from "../../components/ProjectDetail"



const Projects = () => {
    const [searchParams] = useSearchParams();

    const category = searchParams.get("category");

    const filteredProjects =
        !category || category === "todos"
            ? projects
            : projects.filter(
                (project) => project.category === category
            );

    const [selectedCategory, setSelectedCategory] = useState("Todos")

    return (
        <div>
            <h1 className="text-2xl font-bold text-(--color-title) mb-4"></h1>
            <ListProjects projects={filteredProjects} />
        </div>
    )
}

export default Projects