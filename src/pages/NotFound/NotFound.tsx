import { Link } from "react-router-dom";

const NotFound = () => (
  <section className="wrap section sent">
    <h1>This path leads nowhere</h1>
    <p className="lead">The page does not exist or has moved.</p>
    <Link to="/" className="btn">Go to the home page</Link>
  </section>
);

export default NotFound;
