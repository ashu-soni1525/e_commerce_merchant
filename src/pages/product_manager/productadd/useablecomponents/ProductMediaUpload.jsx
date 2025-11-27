import { useFormContext } from "react-hook-form";
import { useState } from "react";

export default function ProductMediaUpload() {
  const { setValue } = useFormContext();

  const [images, setImages] = useState([]);     // unlimited images
  const [videos, setVideos] = useState([]);     // unlimited videos

  // IMAGE UPLOAD HANDLER
  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);

    const previews = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    const updated = [...images, ...previews];
    setImages(updated);

    // store original File[] in RHF
    setValue("images", updated.map((f) => f.file));
  };

  // VIDEO UPLOAD HANDLER
  const handleVideoUpload = (e) => {
    const files = Array.from(e.target.files);

    const previews = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    const updated = [...videos, ...previews];
    setVideos(updated);

    setValue("videos", updated.map((f) => f.file));
  };

  // REMOVE IMAGE
  const removeImage = (index) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    setValue("images", updated.map((f) => f.file));
  };

  // REMOVE VIDEO
  const removeVideo = (index) => {
    const updated = videos.filter((_, i) => i !== index);
    setVideos(updated);
    setValue("videos", updated.map((f) => f.file));
  };

  return (
    <div className="col-span-4">

      {/* ---------------- IMAGES SECTION ---------------- */}
      <label className="text-sm font-medium mb-2 block">Product Images</label>

      <div className="grid grid-cols-3 gap-3">

        {/* UPLOAD BOX */}
        <label className="border-2 border-dashed rounded-lg h-28 cursor-pointer 
                          flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50">
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleImageUpload}
          />
          <span className="text-2xl">📷</span>
          <p className="text-xs">Upload Images</p>
        </label>

        {/* PREVIEW IMAGES */}
        {images.map((img, index) => (
          <div key={index} className="relative">
            <img
              src={img.preview}
              className="rounded-lg object-cover w-full h-28 border"
            />
            <button
              onClick={() => removeImage(index)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Upload unlimited product images.
      </p>

      {/* ---------------- VIDEOS SECTION ---------------- */}
      <label className="text-sm font-medium mt-6 mb-2 block">Product Videos</label>

      <div className="grid grid-cols-3 gap-3">

        {/* UPLOAD BOX */}
        <label className="border-2 border-dashed rounded-lg h-28 cursor-pointer 
                          flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50">
          <input
            type="file"
            accept="video/*"
            multiple
            className="hidden"
            onChange={handleVideoUpload}
          />
          <span className="text-2xl">🎥</span>
          <p className="text-xs">Upload Videos</p>
        </label>

        {/* PREVIEW VIDEOS */}
        {videos.map((vid, index) => (
          <div key={index} className="relative">
            <video
              src={vid.preview}
              className="rounded-lg object-cover w-full h-28 border"
              controls
            />
            <button
              onClick={() => removeVideo(index)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Upload multiple product videos (optional).
      </p>
    </div>
  );
}
