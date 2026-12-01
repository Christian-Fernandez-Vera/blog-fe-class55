import { Frown } from "lucide-react";
import { Link } from "react-router";

export default function NotFound() {
  return (
    <section className="text-center container">
      <Frown size={100} />
      <h1> 404 - Page Not Found</h1>
      <p>Are you sure what you are looking for is on this site?</p>
      <Link to="/" >Back to home</Link>
    </section>
  )
}
