import { FaLaptopCode, FaTimes, FaBars } from "react-icons/fa";
import { Link, NavLink } from "react-router";
import useToggle from "../hooks/useToggle";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/projects", label: "Projects" },
  { to: "/blog", label: "Blog" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

const base = "transition hover:text-blue-400";
const active = "text-blue-400 font-semibold";

const Navbar = () => {
  const { value: isMenuOpen, toggle: toggleMenu } = useToggle();

  return (
    <nav className="bg-gray-800 border-b border-gray-700 shadow-sm sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 text-lg font-bold text-blue-300"
        >
          <FaLaptopCode className="text-blue-400 text-xl" />
          <span>The Friendly Developer</span>
        </Link>
        {/* xs sm md lg xl */}

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="space-x-4 text-sm text-gray-300">
            {navLinks.map((navLink) => (
              <NavLink
                key={navLink.to}
                className={({ isActive }) => (isActive ? active : base)}
                to={navLink.to}
              >
                {navLink.label}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-4">
          <button
            className="text-blue-400 text-xl"
            title="Menu"
            onClick={toggleMenu}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 px-6 py-4 space-y-2 space-x-4 text-center">
          {navLinks.map((navLink) => (
            <NavLink
              key={navLink.to}
              className={({ isActive }) => (isActive ? active : base)}
              to={navLink.to}
            >
              {navLink.label}
            </NavLink>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
