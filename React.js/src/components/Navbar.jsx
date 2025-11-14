import { Link, NavLink } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg font-medium ${
      isActive ? "bg-base-200 text-primary" : "hover:bg-base-200"
    }`;

  return (
    <div className="navbar bg-base-100 border-b sticky top-0 z-40">
      {/* Kiri */}
      <div className="navbar-start">
        {/* HAMBURGER MENU (MOBILE) */}
        <div className="dropdown md:hidden">
          <label tabIndex={0} className="btn btn-ghost">
            ☰
          </label>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52"
          >
            <li>
              <NavLink to="/" className={linkClass}>
                Beranda
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={linkClass}>
                Tentang
              </NavLink>
            </li>
            <li>
              <NavLink to="/shop" className={linkClass}>
                Belanja
              </NavLink>
            </li>
          </ul>
        </div>

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-2 btn btn-ghost text-xl font-bold">
          <img
            src="https://www.smkn1purwosari.sch.id/public/img/fav.png"
            alt="Logo"
            className="w-8 h-8"
          />
          <span>MyLanding</span>
        </Link>
      </div>

      {/* Tengah (Desktop menu) */}
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink to="/" className={linkClass}>
              Beranda
            </NavLink>
          </li>
          <li>
            <NavLink to="/about" className={linkClass}>
              Tentang
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={linkClass}>
              Belanja
            </NavLink>
          </li>
        </ul>
      </div>

      {/* Kanan */}
      <div className="navbar-end gap-2">
        <ThemeToggle />
        <Link to="/login" className="btn btn-primary">
          Mulai
        </Link>
      </div>
    </div>
  );
}
