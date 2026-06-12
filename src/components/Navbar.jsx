import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "15px", padding: "10px" }}>
      <Link to="/">Home</Link>
      <Link to="/category/technology">Technology</Link>
      <Link to="/category/sports">Sports</Link>
      <Link to="/category/business">Business</Link>
      <Link to="/category/india">India</Link>
    </nav>
  );
}