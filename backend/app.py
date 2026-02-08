from flask import Flask, request, jsonify
from flask_cors import CORS
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import os
from PIL import Image
import io

app = Flask(__name__)
CORS(app)  # Allow cross-origin requests from frontend

# Load your trained model
MODEL_PATH = "waste_cnn_model.h5"
try:
    model = load_model(MODEL_PATH)
    print("✅ Model loaded successfully!")
except Exception as e:
    print("❌ Model loading failed:", e)
    model = None

# Classes
CLASS_NAMES = ["Wet", "Dry", "Recyclable"]  # Must match your model training

# Predict route
@app.route("/predict", methods=["POST"])
def predict():
    if model is None:
        return jsonify({"error": "Model not loaded"}), 500

    if "image" not in request.files:
        return jsonify({"error": "No image uploaded"}), 400

    file = request.files["image"]
    if file.filename == "":
        return jsonify({"error": "Empty filename"}), 400

    try:
        # Read image
        img = Image.open(file).convert("RGB")
        img = img.resize((128, 128))  # Must match your model input size
        img_array = image.img_to_array(img)
        img_array = np.expand_dims(img_array, axis=0)
        img_array = img_array / 255.0  # normalize

        # Predict
        preds = model.predict(img_array)[0]
        class_index = int(np.argmax(preds))
        confidence = float(preds[class_index])  # 0-1 float
        prediction = CLASS_NAMES[class_index]

        return jsonify({
            "prediction": prediction,
            "confidence": confidence  # frontend converts to percentage
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    # Run Flask app
    app.run(debug=True, host="0.0.0.0", port=5000)
