import { Link } from "react-router-dom";

const NotFound = ({
  title = "Page not found",
  message = "The page you're looking for doesn't exist or has moved.",
}) => {
  return (
    <div className="container state">
      <h1>{title}</h1>
      <p>{message}</p>
      <div className="actions">
        <Link to="/projects" className="btn btn--primary">
          View projects
        </Link>
        <Link to="/" className="btn">
          Go home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
