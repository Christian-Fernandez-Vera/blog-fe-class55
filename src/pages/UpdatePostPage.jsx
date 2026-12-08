import { useParams } from "react-router";
import PostForm from "../components/features/PostForm";

export default function UpdatePostPage() {
  const { id } = useParams();

  return (
    <section className="container">
      <h1>Update your post {id}</h1>

      <PostForm updateID={id} />
    </section>
  );
}
