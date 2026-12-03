import { useState } from "react";

export default function NewPostPage() {
  const [fields, setFields] = useState({
    title: "",
    content: "",
    isPublic: false,
    categoryId: 0,
  });

  return (
    <section className="container">
      <h1> Create a new post</h1>

      <form>
        {/* Title */}
        <div className="mb-3">
          <label htmlFor="title" className="form-label">
            Post title
          </label>
          <input
            id="title"
            type="text"
            className="form-control"
            value={fields.title}
            onChange={(e) =>
              setFields((actual) => ({ ...actual, title: e.target.value }))
            }
          />
        </div>

        {/* Content */}
        <div className="mb-3">
          <label htmlFor="content" className="form-label">
            Post content
          </label>
          <textarea
            id="content"
            type="text"
            className="form-control"
            rows={6}
            value={fields.content}
            onChange={(e) =>
              setFields((actual) => ({ ...actual, content: e.target.value }))
            }
          ></textarea>
        </div>
        {/* Visibility */}
          <div className="mb-3">
            <div className="form-check">
              <input 
              type="checkbox" 
              id='public'
              className="form-check-input"
              checked={fields.isPublic}
              onChange={e => setFields(actual => ({...actual, isPublic: e.target.checked }))}
              />
              <label htmlFor="public">Make this post public</label>
            
            </div>
          </div>
        {/* Category */}

        {/* Submit btn */}
      </form>
    </section>
  );
}
