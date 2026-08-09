import { Link, useParams } from "react-router-dom";
import { IoClose } from "react-icons/io5";
import { projects } from "../../db/db-projects.json";
import { CiImageOn } from "react-icons/ci";

const ProjectDetail = () => {
  const { slug } = useParams();

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="flex items-center justify-center h-screen">
        <div>
          <h2 className="text-2xl font-bold">Projeto não encontrado</h2>
        </div>
      </section>
    );
  }

  const projectImages = [
    "https://via.placeholder.com/600x400",
    "https://via.placeholder.com/600x400",
    "https://via.placeholder.com/600x400",
    "https://via.placeholder.com/600x400",
  ];

  return (
    <section className="fixed inset-0 bg-(--color-background) backdrop-blur-sm flex items-center justify-center top-15 p-6">
      <div className="relative w-full h-[85vh] overflow-hidden">

        <Link
          to="/projects"
          className="text-(--color-text) absolute top-5 right-5 z-20  shadow hover:text-(--color-accent) transition"
        >
          <IoClose size={25} />
        </Link>

        <div className="grid lg:grid-cols-4 h-full">

          <div className="col-span-3 overflow-y-auto">
            <div className="space-y-6">
              {projectImages.map((image, index) => (
                <div key={index} className="rounded-xl bg-(--color-primary) aspect-square">
                  <CiImageOn className="w-full h-full p-3 opacity-50 transition-all duration-300 group-hover:blur-sm group-hover:brightness-50" />
                </div>
              ))}
            </div>
          </div>

          <div className="bg-(--color-background-secondary) rounded-xl p-9 overflow-y-auto">

            <h1 className="text-(--color-title) text-4xl font-bold mb-4">
              {project.title}
            </h1>

            <p className="text-(--color-text) leading-relaxed mb-8">
              lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>

            <div className="space-y-2 text-(--color-text)">
              <p><strong>ID:</strong> {project.id}</p>
              <p><strong>Categoria:</strong> {project.category}</p>
              <p><strong>Ano:</strong> 2026</p>
            </div>
          </div>
        </div>
      </div >
    </section >
  );
};

export default ProjectDetail;