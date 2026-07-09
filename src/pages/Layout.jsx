import { Outlet } from "react-router-dom";
import Header from "../component/Header";

function Layout() {
  return (
    <div
      style={{ fontFamily: "var(--Inter)" }}
      className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-gray-100 box-border"
    >
      <Header />
      <div className="container mx-auto px-5 md:px-5">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;
