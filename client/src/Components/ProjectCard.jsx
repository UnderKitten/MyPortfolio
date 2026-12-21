import { Link } from "react-router-dom";

const ProjectCard = (props) => (
  <li>
    <Link
      to={`/projects/${props.id}`}
      state={{ fromProjects: true }}
      className="record"
    >
      <img
        src={props.image}
        alt={props.alt || ""}
        width="88"
        height="88"
        loading="lazy"
      />
      <div>
        <h3>{props.title}</h3>
        <p>{props.shortDescription}</p>
      </div>
      <span className="measured">{props.technologies}</span>
    </Link>
  </li>
);

export default ProjectCard;
