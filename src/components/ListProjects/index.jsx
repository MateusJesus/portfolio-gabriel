import ItemProject from "./ItemProject"

const ListProjects = ({ projects }) => {

    return (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {projects.map((project) => (
                <ItemProject key={project.id} project={project} />
            ))}
        </ul>)
}

export default ListProjects