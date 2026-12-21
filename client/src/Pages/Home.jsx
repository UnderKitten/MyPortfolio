import Position from "../Components/Position";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useAppData } from "../Contexts/AppDataProvider";
import LoadingSpinner from "../Components/Loading";
import ErrorMessage from "../Components/ErrorMessage";
import Skills from "../Components/Skills";
import ProjectCard from "../Components/ProjectCard";

const Home = () => {
  const { appData, error } = useAppData();

  return (
    <>
      <section className="hero">
        <div className="container">
          <div>
            <h1>Hello there! My name is Maxim Churzin</h1>
            <Position positions={appData?.positions} />
            <div className="actions">
              <a href="#projects" className="btn btn--primary">
                View my projects
              </a>
            </div>
          </div>
          <img
            className="portrait"
            src="/assets/profile-400.webp"
            srcSet="/assets/profile-400.webp 400w, /assets/profile-800.webp 800w"
            sizes="(min-width: 1024px) 361px, (min-width: 640px) 260px, 181px"
            width="400"
            height="443"
            fetchPriority="high"
            decoding="async"
            alt="Profile picture"
          />
        </div>
      </section>

      {error && <ErrorMessage />}
      {!appData && !error && <LoadingSpinner />}
      {appData && (
        <>
          <section className="section">
            <div className="container">
              <h2>Let me introduce myself</h2>
              <p className="prose-block">{appData.introduction}</p>
            </div>
          </section>

          <section className="section" id="skills">
            <div className="container">
              <h2>My skills</h2>
              <Skills skillCategories={appData.skillCategories} />
            </div>
          </section>

          <section className="section" id="projects">
            <div className="container">
              <h2>Projects</h2>
              <ul className="records">
                {appData.projects.map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </ul>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <h2>Beyond code</h2>
              <p className="prose-block">{appData.beyondCode}</p>
            </div>
          </section>

          <section className="section">
            <div className="container">
              <h2>Let’s connect</h2>
              <p className="contact-line">You can find me on:</p>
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
              <p className="contact-line">mchurzin@outlook.com</p>
            </div>
          </section>
        </>
      )}
    </>
  );
};

export default Home;
