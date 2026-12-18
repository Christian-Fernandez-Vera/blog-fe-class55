import { ArrowRight } from "lucide-react";
import { useEffect } from "react";
import { useState } from "react";
import { Link } from "react-router";
import { backendApi } from "../libs/vars";
import Loader from "../components/ui/Loader";
import placeholder from "../../src/assets/no-image.jpg";

export default function BlogPage() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setisLoading] = useState(false);

  // fetch posts
  useEffect(() => {
    async function fetchPosts() {
      setisLoading(true);
      // Simulazione di delay
      // await new Promise(res => setTimeout(res, 2000));
      const response = await fetch(`${backendApi}posts`);

      const data = await response.json();
      console.log(data);
      setPosts(data);
      setisLoading(false);
    }

    fetchPosts();
  }, []);

  return (
    <section className="container">
      <h1>Our Blog</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex, et. Maiores
        dolores ullam necessitatibus consequuntur quisquam veniam commodi sed
        voluptate? Unde sapiente magnam nulla fugiat at, totam obcaecati
        repellat mollitia.
      </p>

      {isLoading && <Loader />}

      <div className="row row-cols-2 g-4 mb-5">
        {posts.map((post) => (
          <div className="col" key={post.id}>
            <div className="card h-100">
              <img
                className="card-img-top"
                src={post.image ? backendApi + post.image : placeholder}
                alt={post.title}
              />
              <div className="card-body">
                <h3 className="h5">{post.title}</h3>
              </div>
              <card className="footer">
                <Link to={`/blog/${post.id}`}>
                  Read more
                  <ArrowRight size={16} />
                </Link>
              </card>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
