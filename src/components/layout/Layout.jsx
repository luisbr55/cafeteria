import { NavLink, Outlet } from "react-router";
import "./Layout.css";

export default function Layout() {
  return (
    <>
      <nav>
        <NavLink to="/">Inicio</NavLink>
        <NavLink to="/about">Nosotros</NavLink>
        <NavLink to="/terms">Terminos</NavLink>
      </nav>
      <div className="outlet">
        <Outlet />
      </div>
    </>
  );
}
