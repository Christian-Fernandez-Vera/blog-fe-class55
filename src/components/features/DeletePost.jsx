import { useNavigate } from "react-router";
import { backendApi } from "../../libs/vars";

export default function DeletePost({ id }) {
  const navigate = useNavigate()

  async function handleDelete(e) {
    e.preventDefault();

    const hasAccepted = confirm("Are you sure want to delete htis post");
    console.log(hasAccepted);

    if (!hasAccepted) return;

    // Chiamata HTTP delete con id
    console.log("delete post", id);
    const response = await fetch(`${backendApi}posts/${id}`, {
      method: 'DELETE'
    })

    if (!response.ok) {
      //validazioni
    }
    
    navigate('/blog')
  }

  return (
    <form onSubmit={handleDelete}>
      <button type="submit" className="btn btn-danger btn-sm">
        Delete post
      </button>
    </form>
  );
}
