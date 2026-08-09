import { Link } from "react-router-dom";
import { CiImageOn } from "react-icons/ci";

const ItemProject = ({ project }) => {
    
    return (
        <li className="group relative bg-(--color-primary) rounded overflow-hidden transition-transform duration-300 hover:scale-101">
            <Link
                to={`/projects/${project.slug}`}
                className="relative flex items-center justify-center w-full h-full"
            >
                {/* Imagem */}
                <CiImageOn className="w-full h-full p-3 opacity-50 transition-all duration-300 group-hover:blur-sm group-hover:brightness-50" />

                {/* Overlay escuro opcional */}
                <div className="absolute inset-0 bg-black/30 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Título */}
                <span className="absolute bottom-3 left-3 text-white font-bold opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    {project.title}
                </span>
            </Link>
        </li>
    );
};

export default ItemProject;