import { Link } from "react-router-dom";
const NotFound = () => {
    return ( <div className="not-found">
        <p>sorry</p>
        <Link  to="/"> go back to home page</Link>
    </div> );
}
 
export default NotFound;