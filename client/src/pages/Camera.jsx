import { Link } from "react-router-dom";

export default function Camera() {
  return (
    <div className="page">
      <h2>Camera</h2>
      <p>Capture photo with location</p>
      <Link to="/profile">Go to Profile</Link>
    </div>
  );
}
