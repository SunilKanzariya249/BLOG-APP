import { Link } from "react-router-dom";
const BlogList = ({ sendblogs, name }) => {
  // const blogs=props.blogs;
  // const name = props.name;
  return (
    <div className="all">
      <h2>{name}</h2>
      <div>
        {sendblogs.map((blog) => (
          <div className="details" key={blog.id}>
            <Link to={`/blogs/${blog.id}`}>
              <h2>{blog.title}</h2>
              <p>the mess is:{blog.body}</p>
              <p>{blog.author}</p>
            </Link>
          </div>
        ))}{" "}
      </div>
    </div>
  );
};

export default BlogList;
