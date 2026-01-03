
import tensorflow as tf
import numpy as np
from PIL import Image
import os
import json

MODEL_PATH = "../model/cnn_best.h5"
LABEL_PATH = "../model/label_map.json"

def load_labels():
    try:
        with open(LABEL_PATH, "r") as f:
            data = json.load(f)
            # Invert: "A": 0 -> 0: "A"
            return {v: k for k, v in data.items()}
    except Exception as e:
        print(f"Error loading labels: {e}")
        return {}

def test_prediction():
    if not os.path.exists(MODEL_PATH):
        print(f"Model not found at {MODEL_PATH}")
        return

    print(f"Loading model from {MODEL_PATH}...")
    try:
        model = tf.keras.models.load_model(MODEL_PATH)
        input_shape = model.input_shape
        print(f"Model Input Shape: {input_shape}")
    except Exception as e:
        print(f"Failed to load model: {e}")
        return

    labels = load_labels()
    
    # Create a dummy image (random noise) or load a real one if possible
    # Using random noise to see if it biases towards a specific class
    # But ideally we want a real image. 
    # Let's create a blank image for consistency.
    raw_img = Image.new('RGB', (224, 224), color=(128, 128, 128))
    
    # Test 1: Current MobileNet Preprocessing (Target size 224, [-1, 1])
    print("\n--- Test 1: MobileNet Preprocessing (Current) ---")
    img_1 = raw_img.resize((224, 224))
    arr_1 = np.array(img_1)
    arr_1 = np.expand_dims(arr_1, axis=0)
    arr_1 = tf.keras.applications.mobilenet_v2.preprocess_input(arr_1) # [-1, 1] usually
    
    pred_1 = model.predict(arr_1)
    idx_1 = np.argmax(pred_1[0])
    print(f"Prediction: {labels.get(idx_1, idx_1)} (Index: {idx_1})")
    print(f"Confidence: {pred_1[0][idx_1]:.4f}")
    print(f"Top 5: {np.argsort(pred_1[0])[-5:][::-1]}")

    # Test 2: Standard Rescaling [0, 1]
    print("\n--- Test 2: Standard Rescaling [0, 1] ---")
    img_2 = raw_img.resize((224, 224))
    arr_2 = np.array(img_2).astype('float32') / 255.0
    arr_2 = np.expand_dims(arr_2, axis=0)
    
    pred_2 = model.predict(arr_2)
    idx_2 = np.argmax(pred_2[0])
    print(f"Prediction: {labels.get(idx_2, idx_2)} (Index: {idx_2})")
    print(f"Confidence: {pred_2[0][idx_2]:.4f}")

    # Test 3: Raw inputs [0, 255]
    print("\n--- Test 3: Raw Inputs [0, 255] ---")
    img_3 = raw_img.resize((224, 224))
    arr_3 = np.array(img_3)
    arr_3 = np.expand_dims(arr_3, axis=0)
    
    pred_3 = model.predict(arr_3)
    idx_3 = np.argmax(pred_3[0])
    print(f"Prediction: {labels.get(idx_3, idx_3)} (Index: {idx_3})")
    print(f"Confidence: {pred_3[0][idx_3]:.4f}")
    
    # Test 4: Different Input Size (e.g. 64x64)
    # If the model input shape is (None, 64, 64, 3), verification below:
    target_h, target_w = input_shape[1], input_shape[2]
    if target_h is not None and target_h != 224:
        print(f"\n--- Test 4: Correct Input Size ({target_h}x{target_w}) ---")
        img_4 = raw_img.resize((target_h, target_w))
        arr_4 = np.array(img_4).astype('float32') / 255.0
        arr_4 = np.expand_dims(arr_4, axis=0)
        
        pred_4 = model.predict(arr_4)
        idx_4 = np.argmax(pred_4[0])
        print(f"Prediction: {labels.get(idx_4, idx_4)} (Index: {idx_4})")
        print(f"Confidence: {pred_4[0][idx_4]:.4f}")

if __name__ == "__main__":
    test_prediction()
