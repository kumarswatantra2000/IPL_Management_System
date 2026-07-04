import { Link, useLocation } from "react-router-dom";

const NavLink = ({ to, children, className = "" }) => {
  const location = useLocation();
  const isActive = location.pathname === to;

  return (
    <Link
      to={to}
      className={`nav-link px-3 py-2 rounded-md text-sm font-medium transition-colors ${
        isActive
          ? "bg-blue-600 text-white"
          : "text-gray-300 hover:bg-gray-700 hover:text-white"
      } ${className}`}
    >
      {children}
    </Link>
  );
};

export default NavLink;
