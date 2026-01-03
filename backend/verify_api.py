
import requests
from PIL import Image
from io import BytesIO

API_URL = "http://localhost:8000/predict"

def create_test_image():
    # Create a simple RGB image
    img = Image.new('RGB', (224, 224), color=(200, 100, 50))
    buf = BytesIO()
    img.save(buf, format='JPEG')
    buf.seek(0)
    return buf

def test_model(model_name):
    print(f"Testing model: {model_name}")
    img_buf = create_test_image()
    files = {'file': ('test.jpg', img_buf, 'image/jpeg')}
    data = {'model_name': model_name}
    
    try:
        response = requests.post(API_URL, files=files, data=data)
        response.raise_for_status()
        result = response.json()
        print(f"Result: {result['predicted_label']} (Conf: {result['confidence']:.4f})")
    except Exception as e:
        print(f"Failed: {e}")

if __name__ == "__main__":
    test_model("cnn_best.h5")
    test_model("mobilenet_best.h5")
