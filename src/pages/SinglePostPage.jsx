import { useParams } from "react-router"

export default function SinglePostPage() {
  const {id} = useParams();

  return (
    <section className="container">
    <h1> Post title {id}</h1>
    </section>

  )
}
