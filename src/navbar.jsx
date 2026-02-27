import { Link } from "react-router-dom";

function Navbar(){
    return(
        <nav className="navbar">
            <h1>to do</h1>
            <div className="links">
                <Link to="/">home</Link>
                <Link to="/Create">new blog</Link>
            </div>
        </nav>
    );
}
export default Navbar;