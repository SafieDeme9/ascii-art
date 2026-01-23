import { useState, type ChangeEvent } from "react";
import ErrorMessage from "./Errormessage";

type ImageFile = File | null;

export default function Fileinput() {
  const [image, setImage] = useState<ImageFile>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;

    setError(null);

    if (file) {
      const validImageTypes = [
        "image/jpeg",
        "image/png",
        "image/gif",
        "image/webp",
        "image/svg+xml",
      ];

      if (!validImageTypes.includes(file.type)) {
        setError("Choose a supported format (JPEG, PNG, GIF, WebP or SVG)");
        setImage(null);
        setPreview(null);
        e.target.value = "";
        return;
      }

      const maxSize = 5 * 1024 * 1024;
      if (file.size > maxSize) {
        setError("The image is too large. Maximum size: 5MB");
        setImage(null);
        setPreview(null);
        e.target.value = "";
        return;
      }

      setImage(file);
      setError(null);

      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setPreview(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } else {
      setImage(null);
      setPreview(null);
    }
  };

  const handleRemoveImage = () => {
    setImage(null);
    setPreview(null);
    setError(null);

    const fileInput = document.getElementById("imageInput") as HTMLInputElement;
    if (fileInput) {
      fileInput.value = "";
    }
  };

  return (
    <div className="p-4">
      {error && <ErrorMessage>{error}</ErrorMessage>}

      <div className="mb-4">
        <label
          htmlFor="imageInput"
          className="block mb-2 text-sm font-medium text-gray-700"
        >
          Upload your image
        </label>

        <input
          id="imageInput"
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />

        <p className="mt-1 text-xs text-gray-500">
          Supported format : JPEG, PNG, GIF, WebP, SVG. Max 5MB
        </p>
      </div>

      {preview && (
        <div className="mt-4">
          <div className="relative inline-block">
            <img
              src={preview}
              alt="Preview"
              className="max-w-xs max-h-64 rounded-lg shadow-md"
            />
            <button
              type="button"
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center 
              justify-center hover:bg-red-600"
              title="Delete"
            >
              ×
            </button>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            Selected file: {image?.name} (
            {(image ? image.size / 1024 : 0).toFixed(2)} KB)
          </p>
        </div>
      )}

      {image && (
        <div className="mt-6">
          <button
            onClick={() => console.log("Upload image:", image)}
            className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
          >
            Upload image
          </button>
        </div>
      )}
    </div>
  );
}
