import { Outlet } from "react-router";

export default function AppLayout() {
  return (
    <div>
      <header>App Header</header>
      <main>
        <Outlet />
      </main>
      <footer>App Footer</footer>
    </div>
  );
}
