import { Link } from "react-router";

export default function HomePage() {
  return (
    <section className="container">
      <h1>Welcome Home</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex, et. Maiores
        dolores ullam necessitatibus consequuntur quisquam veniam commodi sed
        voluptate? Unde sapiente magnam nulla fugiat at, totam obcaecati
        repellat mollitia.
        <Link to="/blog">Visit our blog</Link>
      </p>
    </section>
  );
}
