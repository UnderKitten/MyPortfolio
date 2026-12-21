import { FaGithub, FaLinkedin } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container">
        <p>
          Designed and Developed by Maxim Churzin. Copyright &copy;{" "}
          {new Date().getFullYear()} MC
        </p>
        <ul className="social">
          <li>
            <a
              href="https://github.com/UnderKitten"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/maximchurzin/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin aria-hidden="true" /> LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
