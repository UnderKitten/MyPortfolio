const defaultPositions = [
  "Software Developer",
  "Product Software Engineer",
  "Interactive Developer",
  "Unity Developer",
];

const Position = ({ positions }) => (
  <ul className="roles">
    {(positions || defaultPositions).map((position) => (
      <li key={position}>{position}</li>
    ))}
  </ul>
);

export default Position;
