# ♻️ AI-Based Smart Waste Segregation System

An intelligent computer vision application that automatically classifies waste into three categories: **Organic Waste**, **Dry Waste**, and **Recyclable Waste**. Built with FastAPI backend and React frontend for cleaner cities and better recycling practices.

## 🌟 Features

- **AI-Powered Classification**: Uses a CNN (Convolutional Neural Network) to classify waste in real-time
- **Three Waste Categories**: 
  - Organic Waste (food, plant matter)
  - Dry Waste (paper, cloth, general waste)
  - Recyclable Waste (plastics, metals, glass)
- **Modern UI/UX**:
  - Drag-and-drop file upload
  - Live image preview
  - Confidence scoring with progress bar
  - Per-class probability visualization
  - Loading indicators and error handling
- **RESTful API**: FastAPI backend with CORS support
- **Demo Mode**: Runs with deterministic mock predictions if TensorFlow isn't installed
- **Responsive Design**: Works on desktop and mobile devices

## 🛠️ Tech Stack

### Backend
- **FastAPI** - High-performance Python web framework
- **TensorFlow/Keras** - Deep learning model inference
- **Pillow** - Image processing
- **Uvicorn** - ASGI server

### Frontend
- **React** - UI library
- **JavaScript** - Application logic
- **CSS3** - Styling with flexbox layout

## 📋 Prerequisites

- **Python 3.11+** (for backend)
- **Node.js 14+** and npm (for frontend)
- **Git** (optional, for cloning)

## 🚀 Installation & Setup

### Step 1: Clone/Download the Repository
```bash
# If cloning from Git
git clone <repository-url>
cd Smart-Waste-Segregation

# Or navigate to the project directory if already downloaded
cd Smart-Waste-Segregation
```

### Step 2: Backend Setup

#### 2.1 Install Python Dependencies
```bash
cd backend
python -m pip install fastapi uvicorn pillow numpy python-multipart
```

**Note on TensorFlow:**
The project includes an optional `cnn_model.h5` file. If you have TensorFlow installed:
```bash
python -m pip install tensorflow==2.12.0
```

If TensorFlow installation fails on Windows, the system will automatically fall back to **demo mode** using deterministic mock predictions. This allows you to test the full application without TensorFlow.

#### 2.2 (Optional) Enable Windows Long Paths for TensorFlow
If TensorFlow fails to install due to file paths, enable long path support (Windows only, requires admin):
```powershell
# Run as Administrator
reg add HKLM\SYSTEM\CurrentControlSet\Control\FileSystem /v LongPathsEnabled /t REG_DWORD /d 1 /f
# Then restart your computer
```

### Step 3: Frontend Setup
```bash
cd frontend
npm install
```

## ▶️ Running the Application

### Start the Backend Server
Open a terminal in the project root and run:
```bash
cd backend
python -m uvicorn main:app --reload --port 8000
```

Expected output:
```
INFO:     Uvicorn running on http://127.0.0.1:8000
```

The API will be available at `http://127.0.0.1:8000`  
Interactive API docs: `http://127.0.0.1:8000/docs`

### Start the Frontend (in a new terminal)
```bash
cd frontend
npm start
```

The React app will open in your browser at `http://localhost:3000`

## 📱 Usage

1. **Open the Application**: Navigate to `http://localhost:3000`
2. **Upload an Image**:
   - Click the upload zone or drag & drop an image file
   - Supported formats: JPG, PNG, GIF, BMP, etc.
3. **Get Prediction**:
   - Click "🔍 Predict Waste" button
   - Wait for the AI to analyze (shows "🔄 Analyzing...")
4. **View Results**:
   - See the predicted waste category
   - View confidence score (0-100%)
   - Check per-class probabilities for all three categories
5. **Try Again**: Click "🔄 Clear" to reset and upload another image

### Demo Mode Indicator
If TensorFlow is not installed, you'll see `ℹ️ Demo mode` at the bottom of results. This means predictions are generated deterministically based on image content (for testing purposes).

## 🔌 API Endpoints

### GET `/`
Health check endpoint
```bash
curl http://127.0.0.1:8000/
```

### POST `/predict`
Classify a waste image

**Request:**
```bash
curl -X POST "http://127.0.0.1:8000/predict" \
  -F "file=@/path/to/image.jpg"
```

**Response:**
```json
{
  "filename": "image.jpg",
  "prediction": "Recyclable Waste",
  "confidence": 0.87,
  "probabilities": {
    "Organic Waste": 0.05,
    "Dry Waste": 0.08,
    "Recyclable Waste": 0.87
  },
  "mock": false
}
```

## 📁 Project Structure

```
Smart-Waste-Segregation/
├── backend/
│   ├── main.py                 # FastAPI application
│   ├── model.py                # Model training script (optional)
│   ├── train_cnn.py            # Training utilities
│   ├── cnn_model.h5            # Pre-trained CNN model (optional)
│   ├── requirements.txt         # Python dependencies
│   └── __pycache__/
├── frontend/
│   ├── src/
│   │   ├── App.js              # Main React component
│   │   ├── App.css             # Styling
│   │   ├── index.js            # Entry point
│   │   └── ...
│   ├── public/
│   │   ├── index.html          # HTML template
│   │   └── ...
│   ├── package.json            # npm dependencies
│   └── ...
└── README.md                   # This file
```

## 🐛 Troubleshooting

### Backend Issues

**Problem**: `uvicorn command not found`
```bash
# Solution: Run via Python module
python -m uvicorn backend.main:app --reload --port 8000
```

**Problem**: `ModuleNotFoundError: No module named 'fastapi'`
```bash
# Solution: Install dependencies
cd backend
python -m pip install -r requirements.txt
```

**Problem**: TensorFlow installation fails on Windows
```bash
# The app will fall back to demo mode automatically
# Or use Conda (recommended):
conda create -n waste python=3.11
conda activate waste
conda install -c conda-forge tensorflow
```

### Frontend Issues

**Problem**: `npm start` fails
```bash
# Clear node_modules and reinstall
rm -r node_modules package-lock.json  # Or use rmdir /s on Windows
npm install
npm start
```

**Problem**: Cannot connect to backend API
- Ensure backend is running on `http://127.0.0.1:8000`
- Check browser console (F12) for CORS errors
- Verify no firewall is blocking port 8000

### Backend Connection Issue

**Problem**: `Error connecting to backend`
- Backend server not running? Start it with: `python -m uvicorn backend.main:app --reload --port 8000`
- Wrong port? Ensure frontend and backend use the same URL (default: `http://127.0.0.1:8000`)

## 🎯 Future Enhancements

- [ ] Deploy to cloud (AWS, Azure, Google Cloud)
- [ ] Add more waste categories (hazardous, medical, etc.)
- [ ] Implement model retraining pipeline
- [ ] Add batch processing for multiple images
- [ ] Mobile app (React Native)
- [ ] Real-time webcam classification
- [ ] Database to track predictions history
- [ ] Docker containerization
- [ ] Multi-language support

## 📊 Model Information

The system uses a **Convolutional Neural Network (CNN)** trained on waste images. 

**Default Input**: 128×128 RGB images  
**Output**: Confidence scores for three waste categories  
**Model File**: `backend/cnn_model.h5` (optional, uses mock predictor if missing)

To train your own model, use the scripts in `backend/`:
```bash
python backend/train_cnn.py --epochs 50 --batch-size 32
```

## 📄 License

This project is open-source. Feel free to use, modify, and distribute.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs and issues
- Suggest new features
- Submit pull requests
- Improve documentation

## 📧 Support

For issues, questions, or suggestions, please open an issue in the repository.

---

**Happy Waste Segregating! ♻️**

*Making our planet cleaner, one prediction at a time.*
