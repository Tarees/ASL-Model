import { CheckCircle, BarChart2 } from "lucide-react";

const PredictionResult = ({ result }) => {
  if (!result) return null;

  // Calculate percentage for width
  const confidencePercent = (result.confidence * 100).toFixed(1);

  return (
    <div className="animate-fade-in mt-4 border border-success-color/30 bg-gradient-to-br from-success-color/10 to-success-color/5 rounded-2xl p-6 text-center shadow-lg relative overflow-hidden">
      {/* Glow background */}
      <div className="absolute top-0 left-0 w-full h-full bg-success-color/5 blur-xl pointer-events-none" />

      <div className="relative z-10">
        <div className="flex items-center justify-center gap-3 mb-2 text-success-color">
          <CheckCircle size={32} />
          <span className="text-xl font-bold tracking-wide uppercase">
            Prediction
          </span>
        </div>
        <div className="text-6xl font-extrabold mb-2 tracking-tighter text-white drop-shadow-sm">
          {result.predicted_label}
        </div>
        <div className="text-text-secondary text-lg">
          Confidence:{" "}
          <span className="text-white font-bold">{confidencePercent}%</span>
        </div>
      </div>

      {result.top_3 && (
        <div className="mt-8 text-left border-t border-white/10 pt-6 relative z-10">
          <div className="flex items-center gap-2 mb-4 text-text-secondary uppercase text-xs font-bold tracking-wider">
            <BarChart2 size={16} />
            <span>Top 3 Predictions</span>
          </div>

          <div className="flex flex-col gap-4">
            {result.top_3.map((item, idx) => (
              <div key={idx} className="relative group">
                <div className="flex justify-between mb-1 text-sm font-medium">
                  <span className="text-white">{item.label}</span>
                  <span className="text-text-secondary group-hover:text-accent transition-colors">
                    {(item.confidence * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="h-2 bg-black/40 rounded-full overflow-hidden backdrop-blur-sm">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ease-out ${
                      idx === 0
                        ? "bg-success-color shadow-[0_0_10px_rgba(76,175,80,0.5)]"
                        : "bg-accent/80"
                    }`}
                    style={{
                      width: `${item.confidence * 100}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictionResult;
