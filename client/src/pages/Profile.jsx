import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Profile() {
    const [photos, setPhotos] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch("http://localhost:5000/api/photos")
            .then(res => res.json())
            .then(data => {
                setPhotos(data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    return (
        <div className="page">
            <h2>Your Photos</h2>

            {loading && <p>Loading...</p>}

            {!loading && photos.length === 0 && (
                <p>No photos found.</p>
            )}

            {photos.map(photo => (
                <div
                    key={photo._id}
                    style={{
                        marginBottom: "20px",
                        background: "#fff",
                        padding: "10px",
                        borderRadius: "8px",
                        width: "320px",
                    }}
                >
                    <img
                        src={photo.image}
                        alt="Captured"
                        style={{ width: "100%", borderRadius: "8px" }}
                    />
                    <p>📍 Latitude: {photo.lat}</p>
                    <p>📍 Longitude: {photo.lon}</p>
                    <p>🕒 {photo.time}</p>
                </div>
            ))}

            <Link to="/camera">Back to Camera</Link>
        </div>
    );
}
