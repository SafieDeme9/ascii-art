import { useState } from 'react';

export default function Fileinput() {
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <>
    <div className="mb-3 w-96">
      <label
        htmlFor="formFile"
        className="mb-2 inline-block text-neutral-700 dark:text-neutral-200"
      >
        Upload your image  
      </label>
      <input
        className="relative border-20"
        type="file"
        id="formFile"
        accept="image/*"
        onChange={handleImageChange}
      />
      
      {preview && (
        <div className="mt-4">
          <img 
            src={preview} 
            alt="Preview" 
            className="max-w-500 rounded-lg shadow-md" 
          />
          <p className="mt-2 text-sm text-gray-600">
            Selected file: {image?.name}
          </p>
        </div>
      )}
    </div>
    </>
  );
}