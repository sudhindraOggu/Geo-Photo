import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Camera from "./pages/Camera";
import Profile from "./pages/Profile";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" />} />
      <Route path="/login" element={<Login />} />
      <Route path="/camera" element={<Camera />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
}

export default App;
