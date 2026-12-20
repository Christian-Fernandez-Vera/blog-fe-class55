import { useEffect } from "react";
import { useState } from "react";
import { backendApi } from "../../libs/vars";
import { useNavigate } from "react-router";

export default function PostForm({ updateID }) {
  const navigate = useNavigate();

  const [fields, setFields] = useState({
    title: "",
    content: "",
    isPublic: false,
    categoryId: 0,
    image: null,
  });

  const [categories, setCategories] = useState([]);
  const [actualImage, setActualImage] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(`${backendApi}categories`);
      const data = await response.json();
      // console.log(data);
      setCategories(data);

      if (updateID) {
        // fetch post da update
        const response = await fetch(`${backendApi}posts/${updateID}`);
        const data = await response.json();
        console.log(data);
        setFields({
          title: data.title,
          content: data.content,
          isPublic: data.isPublic,
          categoryId: data.category.id,
        });

        setActualImage(data.image);
      } else {
        setFields((actual) => ({ ...actual, categoryId: data[0].id }));
      }
    }
    fetchData();
  }, [updateID]);

  async function handleSubmit(e) {
    e.preventDefault();

    // console.log(fields);

    const callURL = updateID
      ? `${backendApi}posts/${updateID}`
      : `${backendApi}posts`;

    const method = updateID ? "PATCH" : "POST";

    // 1. variabile FormData() 'form-data'
    const formData = new FormData();

    // 2. iterazione su fields
    for (const key in fields) {
      if (fields[key] !== null) {
        formData.append(key, fields[key]);
      }
    }

    // fetch POST
    const response = await fetch(callURL, {
      method,
      body: formData,
    });

    // reset dei campi
    const data = await response.json();
    navigate(`/blog/${data.id}`); // Redirect alla pagina di dettaglio post
  }

  return (
    <form onSubmit={handleSubmit}>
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
            id="public"
            className="form-check-input"
            checked={fields.isPublic}
            onChange={(e) =>
              setFields((actual) => ({
                ...actual,
                isPublic: e.target.checked,
              }))
            }
          />
          <label htmlFor="public">Make this post public</label>
        </div>
      </div>
      {/* Category */}
      <div className="mb-4">
        <label htmlFor="category" className="form-label">
          Post category
        </label>
        <select
          id="category"
          className="form-select"
          value={fields.categoryId}
          onChange={(e) =>
            setFields((actual) => ({
              ...actual,
              categoryId: Number(e.target.value),
            }))
          }
        >
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      {/* Image */}

      <div className="mb-4">
        <label htmlFor="image" className="form-label">
          Post Image
        </label>
        <div className="d-flex gap-4 align-items-center">
          {updateID && actualImage && (
            <img
              src={backendApi + actualImage}
              alt={fields.title}
              width={150}
            />
          )}
          <input
            type="file"
            id="image"
            className="form-control"
            accept="image/*"
            // Se si cambia file, viene selezionato solo il primo elemento(0)
            onChange={(e) =>
              setFields((actual) => ({
                ...actual,
                image: e.target.files[0],
              }))
            }
          />
        </div>
      </div>

      {/* Submit btn */}
      <button type="submit" className="btn btn-info">
        {updateID ? "Update" : "Create"} post
      </button>
    </form>
  );
}
