import { Outlet, useLocation } from "react-router-dom";
import NavBar from "./NavBar";

function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <NavBar />
      <main key={pathname}>
        <Outlet />
      </main>
    </>
  );
}

export default Layout;