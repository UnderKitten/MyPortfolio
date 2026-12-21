const Skills = ({ skillCategories }) => (
  <div className="panels">
    {skillCategories.map((category) => (
      <div key={category.id} className="skill-row">
        <h3>{category.title}</h3>
        <ul className="skill-list">
          {category.skills.map((skill) => (
            <li key={skill.id}>
              {skill.icon && (
                <img
                  src={skill.icon}
                  alt=""
                  width="20"
                  height="20"
                  loading="lazy"
                />
              )}
              <span>{skill.name}</span>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

export default Skills;
