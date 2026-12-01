import { Frown } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="text-center container">
      <Frown size={100} className="text-secondary" />
      <h1 className="my-3">404 - Page Not Found</h1>
      <p>Are you sure what you are looking for is on this site?</p>
      <Link className="btn btn-info" to="/">
        Back to home
      </Link>
    </section>
  );
}