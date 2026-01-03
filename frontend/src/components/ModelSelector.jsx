import { Cpu } from "lucide-react";

const ModelSelector = ({ models, selectedModel, onSelect, disabled }) => {
  return (
    <div className="flex flex-col gap-4 w-full">
      <label className="flex items-center gap-2 text-lg font-semibold text-text-secondary">
        <Cpu size={24} className="text-accent" />
        Select Model
      </label>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {models.map((model) => (
          <div
            key={model}
            onClick={() => !disabled && onSelect(model)}
            className={`
              p-4 rounded-xl border text-center text-sm font-medium transition-all duration-200 cursor-pointer
              flex items-center justify-center min-h-[60px] relative overflow-hidden
              ${
                selectedModel === model
                  ? "border-accent bg-accent/20 text-accent shadow-[0_0_15px_rgba(100,108,255,0.3)]"
                  : "border-white/10 bg-white/5 text-text-secondary hover:border-white/30 hover:bg-white/10"
              }
              ${disabled ? "opacity-50 cursor-not-allowed" : ""}
            `}
          >
            {/* Subtle glow effect for selected */}
            {selectedModel === model && (
              <div className="absolute inset-0 bg-accent/5 z-0" />
            )}
            <span className="relative z-10 truncate px-2">{model}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModelSelector;
