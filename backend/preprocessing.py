
import numpy as np
import tensorflow as tf
from PIL import Image
from io import BytesIO

def preprocess_image(image_bytes: bytes, model_type: str = "mobilenet") -> np.ndarray:
    """
    Preprocesses the input image bytes for MobileNetV2 inference.
    
    Steps:
    1. Load image using PIL.
    2. Convert to RGB (to ensure 3 channels).
    3. Resize to 224x224.
    4. Convert to numpy array.
    5. Apply MobileNetV2 preprocess_input.
    """
    image = Image.open(BytesIO(image_bytes))
    
    # Ensure image is RGB (PIL opens as RGB by default for most formats, but just to be safe)
    # The requirement said BGR -> RGB. 
    # If the image comes from a file upload (e.g. JPG/PNG), PIL opens it as RGB.
    # If the model was trained on BGR images (which is common if using cv2 for training), 
    # we might need to convert RGB to BGR.
    # HOWEVER, the requirements explicitly say: "Convert BGR -> RGB". 
    # This usually implies proper color space for standard models which expect RGB.
    # MobileNetV2 pre-trained on ImageNet expects RGB inputs scaled to [-1, 1].
    # So we ensure it is RGB.
    if image.mode != "RGB":
        image = image.convert("RGB")
        
    image = image.resize((224, 224))
    image_array = np.array(image)
    
    # Expand dims to create batch of size 1
    image_array = np.expand_dims(image_array, axis=0)
    
    # MobileNetV2 preprocess_input expects inputs in range [0, 255] or [-1, 1] depending on version,
    # tf.keras.applications.mobilenet_v2.preprocess_input handles this scaling.
    # It converts input from [0, 255] to [-1, 1].
    # tf.keras.applications.mobilenet_v2.preprocess_input handles this scaling.
    # It converts input from [0, 255] to [-1, 1].
    
    if model_type == "mobilenet":
        preprocessed_image = tf.keras.applications.mobilenet_v2.preprocess_input(image_array)
    else:
        # Standard CNN preprocessing: Scale to [0, 1]
        preprocessed_image = image_array.astype('float32') / 255.0

    
    return preprocessed_image
