import { useState } from "react";
import { useParams } from "react-router"
import { backendApi } from "../libs/vars";
import { useEffect } from "react";

export default function SinglePostPage() {
  const {id} = useParams();

  const [post, setPost] = useState(null);

  // preni dati dall api
  useEffect(() => {
  async function fetchPost() {
     const response = await fetch(`${backendApi}posts/${id}`)
     const data = await response.json();
     console.log(data);
     setPost(data);
     
     
  }
  fetchPost();
  }, [id]);

  return (
    <section className="container">
      {post !== null && (
        <>
    <h1> {post.title}</h1>
    <div>
        <span>{ post.category}</span>

    </div>
        <p>{post.content}</p>     
        </>
  
      
      )}

    </section>

  )
}
