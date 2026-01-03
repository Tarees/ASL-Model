
import os
import json
import tensorflow as tf

MODEL_DIR = os.environ.get("MODEL_DIR", "../model")

class ModelManager:
    def __init__(self):
        self.models = {}
        self.labels = {}
        self.default_model = None
        self.model_types = {} # Store 'mobilenet' or 'cnn'
        self._load_labels()
        self._discover_models()


    def _load_labels(self):
        label_path = os.path.join(MODEL_DIR, "label_map.json")
        try:
            with open(label_path, "r") as f:
                # The label_map.json has "A": 0, "B": 1...
                # We need a mapping from index to label string for prediction results.
                # So we invert the map.
                data = json.load(f)
                self.labels = {v: k for k, v in data.items()}
                print(f"Loaded {len(self.labels)} labels.")
        except FileNotFoundError:
            print(f"Error: label_map.json not found in {MODEL_DIR}")
            self.labels = {}

    def _discover_models(self):
        """Finds all .h5 files in the model directory."""
        if not os.path.exists(MODEL_DIR):
            print(f"Model directory {MODEL_DIR} does not exist.")
            return

        for filename in os.listdir(MODEL_DIR):
            if filename.endswith(".h5"):
                print(f"Discovered model: {filename}")
                # We don't load all into memory at once to save RAM? 
                # Or do we? Requirements said "Load multiple ... at startup".
                # Okay, let's load them at startup to avoid latency.
                self._load_model(filename)
                
                if "mobilenet" in filename.lower():
                    self.model_types[filename] = "mobilenet"
                else:
                    self.model_types[filename] = "cnn" # Default to CNN/Standard


    def _load_model(self, filename):
        path = os.path.join(MODEL_DIR, filename)
        try:
            model = tf.keras.models.load_model(path)
            self.models[filename] = model
            print(f"Successfully loaded model: {filename}")
        except Exception as e:
            print(f"Failed to load model {filename}: {e}")

    def get_model(self, model_name: str):
        return self.models.get(model_name)

    def get_model_type(self, model_name: str):
        return self.model_types.get(model_name, "cnn")


    def get_available_models(self):
        return list(self.models.keys())

    def get_label(self, index: int):
        return self.labels.get(index, "Unknown")
