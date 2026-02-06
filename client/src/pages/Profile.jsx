import { Link } from "react-router-dom";

export default function Profile() {
  return (
    <div className="page">
      <h2>Your Photos</h2>
      <p>No photos yet</p>
      <Link to="/camera">Back to Camera</Link>
    </div>
  );
}
