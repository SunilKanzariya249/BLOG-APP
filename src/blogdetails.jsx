import { useParams } from "react-router-dom";
import useFetch from "./useFetch";
import { useNavigate } from "react-router-dom";

const BlogDetails = () => {
  const { id } = useParams();
  const { blogs, isLoading, error } = useFetch(
    "http://localhost:8888/blogs/" + id
  );
  const navigate = useNavigate();
  function handledelete() {
    fetch("http://localhost:8888/blogs/" + blogs.id, {
      method: "DELETE",
    }).then(() => {
      navigate("/");
    });
  }
  return (
    <div className="blog-details">
      {isLoading && <div>Loading...</div>}
      {error && <div>{error}</div>}
      {blogs && (
        <article>
          <h2>{blogs.title}</h2>
          <p> written by:{blogs.author}</p>
          <div>{blogs.body}</div>
        </article>
      )}
      <button className="btn" onClick={handledelete}>delete</button>
    </div>
  );
};

export default BlogDetails;
