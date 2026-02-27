import { useState } from "react";
import { useNavigate } from "react-router-dom";
const Create = () => {
  const [title, setTitle] = useState(" ");
  const [body, setBody] = useState("");
  const [author, setAuthor] = useState("sunil");
  const [pending, setPending] = useState(false);
  const navigate = useNavigate();
  const handlesubmit = (e) => {
    e.preventDefault();
    const blog = { title, body, author };
    setPending(true);
    fetch("http://localhost:8888/blogs", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(blog),
    }).then(() => {
      console.log("new blog added");

      setPending(false);
    //   navigate(-1);
    navigate("/");
    });
  };
  return (
    <div className="Create">
      <form onSubmit={handlesubmit}>
        <lable>Blog Title: </lable>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <lable>Blog Body:</lable>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        ></textarea>
        <lable>Blog author:</lable>
        <select value={author} onChange={(e) => setAuthor(e.target.value)}>
          <option value="sunil">sunil</option>
          <option value="jay">jay</option>
        </select>
        {!pending && <button>add blog</button>}
        {pending && <button>data sending....</button>}
        <p>{title}</p>
        <p>{body}</p>
        <p>{author}</p>
      </form>
    </div>
  );
};

export default Create;
