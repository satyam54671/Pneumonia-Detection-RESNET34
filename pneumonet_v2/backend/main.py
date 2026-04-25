from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastai.vision.all import *
from PIL import Image
import io
import uvicorn

app = FastAPI(title="PneumoNet AI Backend")

# Enable CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, replace with specific frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Model
try:
    path = Path(__file__).parent
    learn_inf = load_learner(path/'export.pkl')
except Exception as e:
    print(f"Error loading model: {e}")
    learn_inf = None

@app.get("/")
async def root():
    return {"message": "PneumoNet API is running", "model_status": "Loaded" if learn_inf else "Error"}

@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    if not learn_inf:
        raise HTTPException(status_code=500, detail="Model not loaded on server")
    
    if file.content_type not in ["image/jpeg", "image/png", "image/jpg"]:
        raise HTTPException(status_code=400, detail="File must be an image (JPEG/PNG)")

    try:
        # Read image
        contents = await file.read()
        img = PILImage.create(io.BytesIO(contents))
        
        # Predict
        pred, pred_idx, probs = learn_inf.predict(img)
        
        # Format response
        # Mapping model labels to user-friendly text if needed
        # Our model classes: ['BACTERIAL', 'NORMAL', 'VIRAL']
        prediction = str(pred)
        confidence = float(probs[pred_idx])
        
        all_probs = {learn_inf.dls.vocab[i]: float(probs[i]) for i in range(len(learn_inf.dls.vocab))}

        return {
            "prediction": prediction,
            "confidence": confidence,
            "all_probabilities": all_probs,
            "is_pneumonia": prediction != "NORMAL"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction error: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
