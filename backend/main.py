from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import io
import hashlib
import numpy as np
from PIL import Image
try:
    import tensorflow as tf
except Exception:
    tf = None

app = FastAPI(title="AI Smart Waste Segregation")

# Enable CORS for frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load trained CNN model if TensorFlow is available
model = None
if tf is not None:
    try:
        model = tf.keras.models.load_model("cnn_model.h5")
    except Exception:
        model = None

# Class labels (must match training order)
classes = ["Organic Waste", "Dry Waste", "Recyclable Waste"]

@app.get("/")
def home():
    return {"message": "Smart Waste Segregation API Running"}

@app.post("/predict")
async def predict_waste(file: UploadFile = File(...)):
    image_bytes = await file.read()
    try:
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
    except Exception as e:
        return {"error": f"Invalid image: {e}"}

    # Preprocess for model if available
    try:
        image_resized = image.resize((128, 128))
        image_arr = np.array(image_resized) / 255.0
        image_arr = np.expand_dims(image_arr, axis=0)
    except Exception:
        image_arr = None

    # If a real model is loaded, use it; otherwise use a deterministic mock predictor
    if model is not None and image_arr is not None:
        try:
            prediction = model.predict(image_arr)
            probs = prediction[0].tolist()
            idx = int(np.argmax(prediction))
            result = classes[idx]
            confidence = float(probs[idx])

            return {
                "filename": file.filename,
                "prediction": result,
                "confidence": confidence,
                "probabilities": {classes[i]: float(probs[i]) for i in range(len(classes))},
                "mock": False,
            }
        except Exception as e:
            return {"error": str(e)}
    else:
        # deterministic mock using SHA-256 of image bytes
        h = hashlib.sha256(image_bytes).digest()
        vals = [h[0], h[1], h[2]]
        total = sum(vals) or 1
        probs = [v / total for v in vals]
        idx = int(np.argmax(probs))
        result = classes[idx]
        confidence = float(probs[idx])

        return {
            "filename": file.filename,
            "prediction": result,
            "confidence": confidence,
            "probabilities": {classes[i]: float(probs[i]) for i in range(len(classes))},
            "mock": True,
        }