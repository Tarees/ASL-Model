import { useState, useEffect } from "react";
import ImageUpload from "../components/ImageUpload";
import ModelSelector from "../components/ModelSelector";
import PredictionResult from "../components/PredictionResult";
import { Loader2 } from "lucide-react";

export default function Home() {
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState("");
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [backendStatus, setBackendStatus] = useState("checking");

  useEffect(() => {
    fetchModels();
  }, []);

  const fetchModels = async () => {
    try {
      const response = await fetch("http://localhost:8000/models");
      if (!response.ok) throw new Error("Failed to fetch models");
      const data = await response.json();
      setModels(data.models);
      if (data.models.length > 0) {
        setSelectedModel(data.models[0]);
      }
      setBackendStatus("connected");
    } catch (err) {
      console.error(err);
      setError(
        "Could not connect to backend. Please ensure the server is running."
      );
      setBackendStatus("error");
    }
  };

  const handlePredict = async (file) => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setPrediction(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("model_name", selectedModel);

    try {
      const response = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Prediction request failed");
      }

      const result = await response.json();
      setPrediction(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center pt-32 pb-12">
      <header className="animate-fade-in mb-8 text-center z-10 w-full">
        <h1 className="text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-accent mb-4 drop-shadow-lg">
          ASL Gesture Recognition
        </h1>

        {backendStatus === "error" && (
          <div className="mx-auto w-fit bg-red-900/50 border border-red-500 text-red-100 px-4 py-2 rounded-lg mb-4">
            Error: Cannot connect to backend server.
          </div>
        )}
      </header>

      <main className="animate-fade-in flex flex-col gap-8 items-center w-full max-w-4xl px-4 z-10">
        <div className="w-full max-w-2xl bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 shadow-xl">
          <ModelSelector
            models={models}
            selectedModel={selectedModel}
            onSelect={setSelectedModel}
            disabled={models.length === 0}
          />
        </div>

        <div className="w-full max-w-2xl bg-bg-secondary/90 border border-white/5 rounded-2xl p-8 shadow-2xl transition hover:border-accent/30">
          <ImageUpload
            onUpload={handlePredict}
            disabled={loading || !selectedModel}
          />

          {loading && (
            <div className="flex justify-center p-8 text-accent">
              <Loader2 className="animate-spin w-12 h-12" />
            </div>
          )}

          {error && (
            <div className="mt-4 text-red-400 text-center font-medium bg-red-900/20 p-3 rounded-lg">
              {error}
            </div>
          )}

          {prediction && !loading && <PredictionResult result={prediction} />}
        </div>
      </main>
    </div>
  );
}
