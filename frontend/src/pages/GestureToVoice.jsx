import { useState, useRef, useEffect, useCallback } from "react";
import Webcam from "react-webcam";
import * as tf from "@tensorflow/tfjs";
import * as handpose from "@tensorflow-models/handpose";
import * as fp from "fingerpose";
import { Gestures } from "../utils/GestureDefinitions";
import { Loader2, Camera, StopCircle, Volume2 } from "lucide-react";

export default function GestureToVoice() {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);
  const [model, setModel] = useState(null);
  const [isListening, setIsListening] = useState(false);
  const [prediction, setPrediction] = useState(null); // { name: "Hello", score: 9.5 }
  const [lastSpoken, setLastSpoken] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Load Model on Mount
  useEffect(() => {
    const loadHandpose = async () => {
      try {
        console.log("Loading Handpose model...");
        const net = await handpose.load();
        console.log("Handpose model loaded.");
        setModel(net);
      } catch (err) {
        console.error("Failed to load handpose model", err);
      }
    };
    loadHandpose();
  }, []);

  const speak = (text) => {
    if (!text || isSpeaking) return;
    if (text === lastSpoken) return; // Debounce

    // Additional debounce check: if we just spoke ANY text in last 2 seconds?
    // Let's rely on standard debounce
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.volume = 1;
    utterance.rate = 1;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      setLastSpoken(text);
      setTimeout(() => setLastSpoken(""), 2500); // Allow repeating after 2.5s
    };
    window.speechSynthesis.speak(utterance);
  };

  const detect = useCallback(async () => {
    if (
      typeof webcamRef.current !== "undefined" &&
      webcamRef.current !== null &&
      webcamRef.current.video.readyState === 4 &&
      model
    ) {
      // Get Video Properties
      const video = webcamRef.current.video;
      const videoWidth = video.videoWidth;
      const videoHeight = video.videoHeight;

      // Set video width
      webcamRef.current.video.width = videoWidth;
      webcamRef.current.video.height = videoHeight;

      // Make Detections
      const hand = await model.estimateHands(video);

      if (hand.length > 0) {
        // Setup Fingerpose Estimator
        const GE = new fp.GestureEstimator(Gestures);

        // Estimate gesture (requiring high confidence 7.5/10)
        const estimatedGestures = GE.estimate(hand[0].landmarks, 7.5);

        if (
          estimatedGestures.gestures !== undefined &&
          estimatedGestures.gestures.length > 0
        ) {
          // Find gesture with highest confidence
          const best = estimatedGestures.gestures.reduce((p, c) => {
            return p.score > c.score ? p : c;
          });

          // "You are Welcome" vs "Hello" (Both vertical palms)
          // Can add custom logic here if needed, but definitions try to separate them.

          setPrediction({ name: best.name, score: best.score });

          // Trigger Voice
          if (best.score > 8.5) {
            // High threshold for voice trigger
            speak(best.name);
          }
        } else {
          setPrediction(null);
        }
      } else {
        setPrediction(null);
      }
    }
  }, [model, lastSpoken, isSpeaking]);

  useEffect(() => {
    let interval;
    if (isListening && model) {
      interval = setInterval(() => {
        detect();
      }, 200); // Check every 200ms for smoother feel than 1s
    }
    return () => clearInterval(interval);
  }, [isListening, model, detect]);

  // Visual Guide Data
  const gestureGuide = [
    { name: "Hello", desc: "Open Palm / Wave", icon: "👋" },
    { name: "Thank You", desc: "Peace Sign", icon: "✌️" },
    { name: "I Love You", desc: "🤟 Sign", icon: "🤟" },
    { name: "Stop", desc: "Closed Fist", icon: "✊" },
    { name: "You are Welcome", desc: "Straight Palm (Praying)", icon: "🙏" },
  ];

  return (
    <div className="w-full max-w-4xl mx-auto pt-32 pb-12 px-6 flex flex-col items-center">
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="text-4xl font-bold mb-2">Gesture to Voice</h1>
        <p className="text-text-secondary">
          Real-time Translation (Client-Side)
        </p>
      </div>

      <div className="relative w-full max-w-2xl aspect-video bg-black rounded-3xl overflow-hidden border border-white/10 shadow-2xl mb-8 group">
        {!isListening ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-bg-secondary/80 backdrop-blur-sm z-10 transition-all">
            {!model ? (
              <div className="flex flex-col items-center gap-2">
                <Loader2 className="animate-spin text-accent w-10 h-10" />
                <span className="text-text-secondary">Loading AI Model...</span>
              </div>
            ) : (
              <button
                onClick={() => setIsListening(true)}
                className="flex flex-col items-center gap-4 group-hover:scale-105 transition-transform"
              >
                <div className="w-20 h-20 rounded-full bg-white text-black flex items-center justify-center">
                  <Camera size={32} />
                </div>
                <span className="font-semibold text-lg">Start Camera</span>
              </button>
            )}
          </div>
        ) : (
          <>
            <Webcam
              ref={webcamRef}
              audio={false}
              className="w-full h-full object-cover mirror-mode"
              style={{ transform: "scaleX(-1)" }}
            />

            {/* Result Overlay on Video */}
            {prediction && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 pointer-events-none">
                <div className="bg-black/60 backdrop-blur-md text-white px-8 py-4 rounded-2xl flex flex-col items-center animate-fade-in border border-white/20">
                  <span className="text-5xl font-bold mb-2">
                    {prediction.name}
                  </span>
                  <div className="flex items-center gap-2 text-sm text-gray-300">
                    <Volume2 size={16} className="text-accent" />
                    <span>Speaking...</span>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={() => setIsListening(false)}
              className="absolute bottom-6 right-6 p-3 bg-red-500/80 hover:bg-red-500 text-white rounded-full backdrop-blur-md transition-colors z-20"
            >
              <StopCircle size={24} />
            </button>

            <div className="absolute top-6 left-6 px-3 py-1 bg-red-500/90 text-white text-xs font-bold rounded-full flex items-center gap-2 z-20">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse"></span>
              LIVE
            </div>
          </>
        )}
      </div>

      {/* Guide Section */}
      <div className="w-full max-w-4xl">
        <h3 className="text-xl font-semibold mb-6 text-center text-white/80">
          Supported Gestures
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {gestureGuide.map((g) => (
            <div
              key={g.name}
              className="p-4 bg-bg-secondary/50 rounded-xl border border-white/5 hover:border-accent/50 transition-colors group cursor-help text-center"
            >
              <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">
                {g.icon}
              </div>
              <div className="text-accent font-bold text-base mb-1">
                {g.name}
              </div>
              <div className="text-xs text-text-secondary">{g.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
