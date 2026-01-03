import { useState } from "react";
import { Upload, X } from "lucide-react";

const ImageUpload = ({ onUpload, disabled }) => {
  const [preview, setPreview] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);

    // Trigger upload
    onUpload(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const clearImage = (e) => {
    e.stopPropagation();
    setPreview(null);
  };

  return (
    <div
      className={`
        relative flex flex-col items-center justify-center min-h-[250px]
        border-2 border-dashed rounded-2xl p-8 transition-all duration-300
        ${
          isDragging
            ? "border-accent bg-accent/10 scale-[1.02]"
            : "border-white/20 hover:border-white/40 bg-white/5"
        }
        ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}
      `}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => !disabled && document.getElementById("fileInput").click()}
    >
      <input
        type="file"
        id="fileInput"
        accept="image/*"
        onChange={handleChange}
        disabled={disabled}
        hidden
      />

      {preview ? (
        <div className="relative w-full max-h-[400px] flex justify-center group">
          <img
            src={preview}
            alt="Preview"
            className="max-w-full max-h-[300px] rounded-lg shadow-lg border border-white/10"
          />
          <button
            onClick={clearImage}
            className="absolute -top-3 -right-3 p-2 bg-bg-tertiary border border-white/20 rounded-full text-white hover:bg-red-500 hover:border-red-500 transition-colors shadow-lg z-10"
          >
            <X size={18} />
          </button>
        </div>
      ) : (
        <div className="text-text-secondary text-center group-hover:text-white transition-colors">
          <Upload
            size={48}
            className={`mb-4 mx-auto transition-colors ${
              isDragging
                ? "text-accent"
                : "text-text-secondary group-hover:text-accent"
            }`}
          />
          <p className="text-xl font-medium mb-2">
            Drag & Drop or Click to Upload
          </p>
          <p className="text-sm opacity-60">Supports JPG, PNG</p>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
