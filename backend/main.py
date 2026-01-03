
from fastapi import FastAPI, File, UploadFile, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import numpy as np

from preprocessing import preprocess_image
from model_loader import ModelManager

app = FastAPI(title="ASL Gesture Recognition API")

# Setup CORS
origins = [
    "http://localhost:3000",
    "http://localhost:5173", # Vite default
    "*" # For development simplicity
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Model Manager
model_manager = ModelManager()

@app.get("/")
def read_root():
    return {"message": "ASL Gesture Recognition API is running"}

@app.get("/models")
def get_models():
    """Returns a list of available models."""
    return {"models": model_manager.get_available_models()}

@app.post("/predict")
async def predict_gesture(file: UploadFile = File(...), model_name: str = Form(...)):
    """
    Predicts the gesture from the uploaded image using the specified model.
    """
    model = model_manager.get_model(model_name)
    if not model:
        raise HTTPException(status_code=404, detail=f"Model '{model_name}' not found")

    try:
        contents = await file.read()
        model_type = model_manager.get_model_type(model_name)
        processed_image = preprocess_image(contents, model_type=model_type)
        
        predictions = model.predict(processed_image)
        # predictions is shape (1, num_classes)
        prediction_scores = predictions[0]
        
        predicted_index = np.argmax(prediction_scores)
        predicted_label = model_manager.get_label(int(predicted_index))
        confidence = float(prediction_scores[predicted_index])
        
        # Get top 3 predictions
        top_3_indices = prediction_scores.argsort()[-3:][::-1]
        top_3_results = []
        for idx in top_3_indices:
            top_3_results.append({
                "label": model_manager.get_label(int(idx)),
                "confidence": float(prediction_scores[idx])
            })

        return JSONResponse(content={
            "predicted_label": predicted_label,
            "confidence": confidence,
            "top_3": top_3_results
        })

    except Exception as e:
        import traceback
        traceback.print_exc()
        raise HTTPException(status_code=500, detail=f"Prediction failed: {str(e)}")

# This allows running via `python main.py` directly if needed, though running via uvicorn CLI is preferred.
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
