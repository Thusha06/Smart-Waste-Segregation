import React, { useState, useRef } from "react";
import Webcam from "react-webcam";
import CountUp from "react-countup";

// Example SVG icons (replace with your own if you want)
const WetIcon = () => (
  <svg width="50" height="50" viewBox="0 0 64 64">
    <circle cx="32" cy="32" r="30" fill="#00bcd4" />
    <path d="M32 12 L36 32 L28 32 Z" fill="#fff" />
  </svg>
);

const DryIcon = () => (
  <svg width="50" height="50" viewBox="0 0 64 64">
    <rect x="12" y="12" width="40" height="40" fill="#ff9800" />
    <path d="M20 20 L44 44" stroke="#fff" strokeWidth="4" />
  </svg>
);

const RecyclableIcon = () => (
  <svg width="50" height="50" viewBox="0 0 64 64">
    <polygon points="32,8 56,56 8,56" fill="#4caf50" />
    <path d="M32 16 L32 48" stroke="#fff" strokeWidth="4" />
  </svg>
);

function App() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [result, setResult] = useState("");
  const [confidence, setConfidence] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showWebcam, setShowWebcam] = useState(false);

  const webcamRef = useRef(null);

  // Handle file upload
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setResult("");
      setConfidence(0);
      setError("");
    }
  };

  // Capture from webcam
  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot();
    setPreview(imageSrc);
    setImage(dataURLtoFile(imageSrc, "webcam.jpg"));
    setResult("");
    setConfidence(0);
    setError("");
  };

  // Convert dataURL to File for backend
  const dataURLtoFile = (dataurl, filename) => {
    const arr = dataurl.split(",");
    const mime = arr[0].match(/:(.*?);/)[1];
    const bstr = atob(arr[1]);
    let n = bstr.length;
    const u8arr = new Uint8Array(n);
    while (n--) u8arr[n] = bstr.charCodeAt(n);
    return new File([u8arr], filename, { type: mime });
  };

  // Handle prediction
  const handlePredict = async () => {
    if (!image) {
      setError("⚠️ Please upload or take a photo first");
      return;
    }

    setLoading(true);
    setResult("");
    setConfidence(0);
    setError("");

    const formData = new FormData();
    formData.append("image", image);

    try {
      const response = await fetch("http://127.0.0.1:5000/predict", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.error) setError("❌ " + data.error);
      else {
        setResult(data.prediction);
        if (data.confidence) setConfidence(Math.round(data.confidence * 100));
      }
    } catch (err) {
      setError("❌ Error connecting to backend");
    }

    setLoading(false);
  };

  // Custom card styles
  const getCardStyle = (type) => {
    switch (type.toLowerCase()) {
      case "wet":
        return { backgroundColor: "#e0f7fa", color: "#00bcd4", icon: <WetIcon /> };
      case "dry":
        return { backgroundColor: "#fff3e0", color: "#ff9800", icon: <DryIcon /> };
      case "recyclable":
        return { backgroundColor: "#e8f5e9", color: "#4caf50", icon: <RecyclableIcon /> };
      default:
        return { backgroundColor: "#f5f5f5", color: "#333", icon: null };
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #a1c4fd, #c2e9fb)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          textAlign: "center",
          padding: "40px",
          borderRadius: "30px",
          backdropFilter: "blur(15px)",
          backgroundColor: "rgba(255,255,255,0.2)",
          boxShadow: "0 8px 30px rgba(0,0,0,0.2)",
        }}
      >
        <h1
          style={{
            color: "#333",
            marginBottom: "30px",
            fontWeight: "bold",
            letterSpacing: "1px",
          }}
        >
          ♻️ Smart Waste Segregation
        </h1>

        {/* File Upload */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          style={{
            padding: "15px",
            borderRadius: "12px",
            cursor: "pointer",
            border: "2px dashed #fff",
            width: "100%",
            fontWeight: "bold",
            backgroundColor: "rgba(255,255,255,0.3)",
            color: "#333",
            marginBottom: "20px",
          }}
        />

        {/* Webcam */}
        <button
          onClick={() => setShowWebcam(!showWebcam)}
          style={{
            padding: "12px 25px",
            marginBottom: "20px",
            borderRadius: "50px",
            border: "none",
            background: "#00bcd4",
            color: "#fff",
            fontWeight: "bold",
            cursor: "pointer",
            marginRight: "10px",
          }}
        >
          {showWebcam ? "Close Camera" : "Use Camera"}
        </button>

        {showWebcam && (
          <div style={{ marginBottom: "15px" }}>
            <Webcam
              audio={false}
              screenshotFormat="image/jpeg"
              ref={webcamRef}
              width={400}
              videoConstraints={{ facingMode: "environment" }}
              style={{ borderRadius: "20px" }}
            />
            <br />
            <button
              onClick={capturePhoto}
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                borderRadius: "50px",
                border: "none",
                background: "#4caf50",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              Capture Photo
            </button>
          </div>
        )}

        {/* Image Preview */}
        {preview && (
          <img
            src={preview}
            alt="preview"
            style={{
              width: "100%",
              maxHeight: "300px",
              objectFit: "cover",
              borderRadius: "20px",
              marginBottom: "20px",
            }}
          />
        )}

        {/* Predict Button */}
        <button
          onClick={handlePredict}
          style={{
            padding: "18px 35px",
            fontSize: "18px",
            fontWeight: "bold",
            borderRadius: "50px",
            border: "none",
            cursor: "pointer",
            background: "linear-gradient(90deg, #4CAF50, #81C784)",
            color: "#fff",
            boxShadow: "0 8px 20px rgba(0,0,0,0.25)",
            marginBottom: "20px",
          }}
        >
          {loading ? "Predicting..." : "Predict Waste Type"}
        </button>

        {/* Prediction Result Card */}
        {result && (
          <div
            style={{
              marginTop: "25px",
              padding: "25px",
              borderRadius: "25px",
              color: getCardStyle(result).color,
              backgroundColor: getCardStyle(result).backgroundColor,
              fontSize: "22px",
              fontWeight: "bold",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "10px",
              animation: "slideIn 0.6s forwards",
            }}
          >
            <span>{getCardStyle(result).icon}</span>
            <span>{result} Waste</span>
            <span>
              <CountUp start={0} end={confidence} duration={1.5} />%
            </span>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            style={{
              marginTop: "20px",
              fontSize: "16px",
              color: "red",
              animation: "fadeIn 0.5s",
            }}
          >
            {error}
          </div>
        )}

        {/* Animations */}
        <style>
          {`
            @keyframes slideIn {
              from { transform: translateY(50px); opacity: 0; }
              to { transform: translateY(0); opacity: 1; }
            }
            @keyframes fadeIn {
              from { opacity: 0; transform: translateY(-10px);}
              to { opacity: 1; transform: translateY(0);}
            }
          `}
        </style>
      </div>
    </div>
  );
}

export default App;
