import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="page">
      <h2>Geo-Photo</h2>
      <p>Login to continue</p>
      <button>Login with Google</button>
      <br /><br />
      <Link to="/camera">Continue (temp)</Link>
    </div>
  );
}
