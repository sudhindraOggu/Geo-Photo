import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function Camera() {
    const videoRef = useRef(null);
    const canvasRef = useRef(null);

    const [lat, setLat] = useState(null);
    const [lon, setLon] = useState(null);
    const [photo, setPhoto] = useState(null);
    const [error, setError] = useState("");

    // Open camera
    useEffect(() => {
        navigator.mediaDevices
            .getUserMedia({ video: { facingMode: "environment" } })
            .then((stream) => {
                const video = videoRef.current;
                video.srcObject = stream;

                video.onloadedmetadata = () => {
                    video.play();
                };
            })

            .catch(() => {
                setError("Camera access denied");
            });

        // Get location
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setLat(pos.coords.latitude);
                setLon(pos.coords.longitude);
            },
            () => {
                setError("Location access denied");
            }
        );
    }, []);

    const capturePhoto = () => {
        const video = videoRef.current;
        const canvas = canvasRef.current;

        console.log("CAPTURE CLICKED");

        if (!video || !canvas) {
            console.log("Video or canvas missing");
            return;
        }

        console.log("Video size:", video.videoWidth, video.videoHeight);

        if (video.videoWidth === 0) {
            console.log("Video not ready");
            return;
        }

        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(video, 0, 0);

        const imageData = canvas.toDataURL("image/png");
        console.log("Image data length:", imageData.length);

        setPhoto(imageData);

        if (video.srcObject) {
            video.srcObject.getTracks().forEach(track => track.stop());
        }

    };

    



    const savePhoto = async () => {

        if (!photo || lat === null || lon === null) {
        alert("Photo or location missing");
        return;
    }
    
        const payload = {
            image: photo,
            lat,
            lon,
            time: new Date().toLocaleString(),
        };

        try {
            const res = await fetch("http://localhost:5000/api/photos", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(payload),
            });

            if (!res.ok) {
                throw new Error("Failed to save photo");
            }

            alert("Photo saved successfully");
        } catch (err) {
            alert("Error saving photo");
            console.error(err);
        }
    };




    return (
        <div className="page">
            <h2>Camera</h2>
            <canvas ref={canvasRef} style={{ display: "none" }} />
            {error && <p style={{ color: "red" }}>{error}</p>}

            {!photo && (
                <>
                    <video
                        ref={videoRef}
                        autoPlay
                        playsInline
                        style={{ width: "300px", borderRadius: "8px" }}
                    />
                    <br /><br />
                    <button onClick={capturePhoto}>Capture Photo</button>
                </>
            )}

            {photo && (
                <>
                    <img
                        src={photo}
                        alt="Captured"
                        style={{ width: "300px", borderRadius: "8px" }}
                    />
                    <p>📍 Latitude: {lat}</p>
                    <p>📍 Longitude: {lon}</p>
                    <button
                        onClick={async () => {
                            await savePhoto();
                            window.location.href = "/profile";
                        }}
                    >
                        Save & View Profile
                    </button>


                </>
            )}

            <br /><br />
            <Link to="/profile">Go to Profile</Link>
        </div>
    );
}
