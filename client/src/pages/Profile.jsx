import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Profile() {
    const [photos, setPhotos] = useState([]);

    useEffect(() => {
        const storedPhotos = JSON.parse(localStorage.getItem("photos")) || [];
        setPhotos(storedPhotos);
    }, []);

    return (
        <div className="page">
            <h2>Your Photos</h2>

            {photos.length === 0 && <p>No photos captured yet.</p>}

            {photos.map((p, index) => (
                <div
                    key={index}
                    style={{
                        marginBottom: "20px",
                        background: "#fff",
                        padding: "10px",
                        borderRadius: "8px",
                        width: "320px",
                    }}
                >
                    <img
                        src={p.image}
                        alt="Captured"
                        style={{ width: "100%", borderRadius: "8px" }}
                    />
                    <p>📍 Latitude: {p.lat}</p>
                    <p>📍 Longitude: {p.lon}</p>
                    <p>🕒 {p.time}</p>
                </div>
            ))}

            <Link to="/camera">Back to Camera</Link>
        </div>
    );
}
