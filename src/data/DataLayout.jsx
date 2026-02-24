import { NavLink, Outlet } from "react-router";
import "./data.css";
export default function DataLayout() {
  return (
    <div>
      <header>
        <h1>this is header</h1>
      </header>
      <div>
        <ul>
          <li>
            <NavLink to="/data/home">Home</NavLink>
          </li>
          <li>
            <NavLink
              to={{
                pathname: "/data/about",
                search: "?category=shoes",
                hash: "#top",
              }}
            >
              About
            </NavLink>
          </li>
          <li>
            <NavLink to="/data/products/1/detail/2/nama">Product Detail</NavLink>
          </li>
        </ul>
        <div>
          <Outlet />
        </div>
      </div>
      <footer>
        <h1>this is footer</h1>
      </footer>
    </div>
  );
}
