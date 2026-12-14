import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import ErrorMessage from "../Components/ErrorMessage";
import LoadingSpinner from "../Components/Loading";
import { useAppData } from "../Contexts/AppDataProvider";
import NotFound from "./NotFound";

const ProjectDetail = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { appData, error, isLoading } = useAppData();

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage />;

  const projects = appData?.projects || [];
  const index = projects.findIndex((p) => p.id === id);
  const project = projects[index];
  const previousProject = projects[index - 1];
  const nextProject = projects[index + 1];

  if (!project) {
    return (
      <NotFound
        title="Project not found"
        message="This project may have moved or been removed."
      />
    );
  }

  const backToProjects = (event) => {
    if (location.state?.fromProjects) {
      event.preventDefault();
      navigate(-1);
    }
  };

  return (
    <div className="container page">
      <Link
        to="/projects"
        onClick={backToProjects}
        className="text-link back"
      >
        Back to projects
      </Link>
      <div className="detail">
        <div>
          <h1>{project.title}</h1>
          {project.technologies && (
            <span className="measured">{project.technologies}</span>
          )}
          <div className="prose">
            {documentToReactComponents(project.description)}
          </div>
          <div className="actions">
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <FaExternalLinkAlt aria-hidden="true" /> View Project
              </a>
            )}
            {project.gitLink && (
              <a
                href={project.gitLink}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
              >
                <FaGithub aria-hidden="true" /> Source Code
              </a>
            )}
          </div>
        </div>
        <img
          src={project.imageLarge || project.image}
          alt={project.title}
          className="shot"
        />
      </div>
      <nav aria-label="Other projects" className="trail">
        {previousProject && (
          <Link to={`/projects/${previousProject.id}`} className="prev">
            <small>Previous</small>
            <strong>{previousProject.title}</strong>
          </Link>
        )}
        {nextProject && (
          <Link to={`/projects/${nextProject.id}`} className="next">
            <small>Next</small>
            <strong>{nextProject.title}</strong>
          </Link>
        )}
      </nav>
    </div>
  );
};

export default ProjectDetail;
