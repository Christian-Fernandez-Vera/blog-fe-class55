export default function DeletePost() {
  function handleDelete() {
    
  }

  return (
      <form onSubmit={handleDelete}>
        <button type="submit" className="btn btn-danger btn-sm">
          Delete post
        </button>
      </form>
  )
}
