import { Link } from "react-router-dom";

const NotFoundPage = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Page not found 🙈</h1>
      <Link to="/">Go Home</Link>
    </div>
  );
};

export default NotFoundPage;
