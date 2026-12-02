import { useEffect } from "react";
import { useState } from "react"

export default function BlogPage() {
  const [posts, setPosts] = useState([])

  // fetch posts
  useEffect(() => {
    async function fetchPosts() {
      const response = await fetch('http://localhost:3000/posts');

      const data = await response.json();
      console.log(data);
    }

    fetchPosts();
  }, []);


  return (
<section className="container">
  <h1>Our Blog</h1>
  <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex, et. Maiores dolores ullam necessitatibus consequuntur quisquam veniam commodi sed voluptate? Unde sapiente magnam nulla fugiat at, totam obcaecati repellat mollitia.</p>

  list dei post

</section>
  );
}
