export default function DeletePost({ id }) {
  function handleDelete(e) {
    e.preventDefault();

    const hasAccepted = confirm("Are you sure want to delete htis post");
    console.log(hasAccepted);

    if (!hasAccepted) return;

    // Chiamata HTTP delete con id
    console.log("delete post", id);
  }

  return (
    <form onSubmit={handleDelete}>
      <button type="submit" className="btn btn-danger btn-sm">
        Delete post
      </button>
    </form>
  );
}
