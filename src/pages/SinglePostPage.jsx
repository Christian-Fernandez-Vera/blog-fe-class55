import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { backendApi } from "../libs/vars";
import { useEffect } from "react";
import { Pen } from "lucide-react";
import Loader from "../components/ui/Loader";
import Alert from "../components/ui/Alert";
import { FileWarning } from "lucide-react";
import DeletePost from "../components/features/DeletePost";

export default function SinglePostPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  // preni dati dall api
  useEffect(() => {
    async function fetchPost() {
      try {
        setIsLoading(true);

        // await new Promise((res) => setTimeout(res, 2000));

        const response = await fetch(`${backendApi}posts/${id}`);
        console.log(response);
        if (!response.ok) {
          if(response.status === 404 || response.status === 400) {
            navigate('/404');
            return;
          }else {
              throw new Error("Error fetching data, please try later");     
          }

        }

        const data = await response.json();
        console.log(data);
        setPost(data);
        setIsLoading(false);
      } catch (e) {
        console.log(e.message);
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPost();
  }, [id, navigate]);

  return (
    <section className="container">
      {isLoading && <Loader />}
      {error !== "" && <Alert type="danger">
        
        <FileWarning size={15} className="me-2" />
        {error}</Alert>}
      {post !== null && (
        <>
          <h1> {post.title}</h1>
          <div className="d-flex gap-2 aling-items-center mb-3">
            <span className="badge text-bg-info text-uppercase">
              {post.category.name}
            </span>
            <span>
              <Pen size={16} className="me-2" />
              {new Date(post.createdAt).toLocaleDateString("it-IT")}
            </span>
            <Link className="btn btn-warning btn-sm" to={`/update-post/${id}`}>Edit post</Link>
            <DeletePost id={post.id} />
          </div>
          {post.image && <img 
          className="img-fluid mb-3" 
          src={backendApi + post.image} 
          alt={post.imageAlt} 
          />}
          <p>{post.content}</p>
        </>
      )}
    </section>
  );
}
