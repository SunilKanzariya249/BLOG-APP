import BlogList from "./BlogList";
import useFetch from "./useFetch";

const Home = () => {
  const {blogs,isLoading,error}=useFetch("http://localhost:8888/blogs")

  
  return (
    <>
      <div className="Home">
        {error && <div>{error}</div>}
        {isLoading && <div>Loading...</div>}
        {blogs && <BlogList sendblogs={blogs} name="all blogs" />}
      </div>
    </>
  );
};
export default Home;
