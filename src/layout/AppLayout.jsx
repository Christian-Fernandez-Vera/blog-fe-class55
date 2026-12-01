import { Outlet } from "react-router";
import AppHeader from "./AppHeader";

export default function AppLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* <header>App Header</header> */}
      <AppHeader />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <footer>App Footer</footer>
    </div>
  );
}
