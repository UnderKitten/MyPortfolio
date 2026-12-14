import ProjectCard from "../Components/ProjectCard";
import LoadingSpinner from "../Components/Loading";
import ErrorMessage from "../Components/ErrorMessage";
import { useAppData } from "../Contexts/AppDataProvider";

const Projects = () => {
  const { appData, error, isLoading } = useAppData();
  const projects = appData?.projects || [];

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage />;

  return (
    <div className="container page">
      <h1>Projects</h1>
      <ul className="records" style={{ marginTop: "var(--space-xl)" }}>
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </ul>
    </div>
  );
};

export default Projects;
