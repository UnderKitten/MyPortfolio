import { Link, NavLink } from "react-router-dom";

const NavBar = () => {
  const navItems = [
    { name: "Projects", to: "/projects" },
  ];

  return (
    <header className="site-header">
      <div className="container">
        <Link to="/" preventScrollReset className="wordmark">
          Maxim Churzin
        </Link>
        <nav className="site-nav" aria-label="Main">
          {navItems.map((item) => (
            <NavLink key={item.name} to={item.to}>
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default NavBar;
