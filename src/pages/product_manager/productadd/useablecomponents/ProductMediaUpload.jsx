// import { useFormContext } from "react-hook-form";
// import { useState } from "react";

// export default function ProductMediaUpload() {


//   const [images, setImages] = useState([]);     // unlimited images
//   const [videos, setVideos] = useState([]);     // unlimited videos
//     const { setValue, watch, formState: { errors } } = useFormContext();
//   // IMAGE UPLOAD HANDLER
//   const handleImageUpload = (e) => {
//     const files = Array.from(e.target.files);



//     const previews = files.map((file) => ({
//       file,
//       preview: URL.createObjectURL(file),
//     }));

//     const updated = [...images, ...previews];
//     setImages(updated);

//     // store original File[] in RHF
//     setValue("images", updated.map((f) => f.file), { shouldValidate: true });

//   };

//   // VIDEO UPLOAD HANDLER
//   const handleVideoUpload = (e) => {
//     const files = Array.from(e.target.files);

//     const previews = files.map((file) => ({
//       file,
//       preview: URL.createObjectURL(file),
//     }));

//     const updated = [...videos, ...previews];
//     setVideos(updated);

//     setValue("videos", updated.map((f) => f.file));
//   };

//   // REMOVE IMAGE
//   const removeImage = (index) => {
//     const updated = images.filter((_, i) => i !== index);
//     setImages(updated);
//     setValue("images", updated.map((f) => f.file), { shouldValidate: true });

//   };

//   // REMOVE VIDEO
//   const removeVideo = (index) => {
//     const updated = videos.filter((_, i) => i !== index);
//     setVideos(updated);
//     setValue("videos", updated.map((f) => f.file));
//   };

//   return (
//     <div className="col-span-4">

//       {/* ---------------- IMAGES SECTION ---------------- */}
//       <label className="text-sm font-medium mb-2 block">Product Images</label>

//       <div className="grid grid-cols-3 gap-3">

//         {/* UPLOAD BOX */}
//         <label className="border-2 border-dashed rounded-lg h-28 cursor-pointer 
//                           flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50">
//           <input
//             type="file"
//             accept="image/*"
//             multiple
//             className="hidden"
//             onChange={handleImageUpload}
//           />
//           <span className="text-2xl">📷</span>
//           <p className="text-xs">Upload Images</p>
//         </label>

//         {/* PREVIEW IMAGES */}
//         {images.map((img, index) => (
//           <div key={index} className="relative">
//             <img
//               src={img.preview}
//               className="rounded-lg object-cover w-full h-28 border"
//             />
//             <button
//               onClick={() => removeImage(index)}
//               className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
//             >
//               ×
//             </button>
//           </div>
//         ))}


//       </div>
//  {errors?.images && (
//           <p className="text-red-500 text-sm mt-2">
//             {errors.images.message}
//           </p>
//         )}
//       <p className="text-xs text-gray-500 mt-2">
//         Upload unlimited product images.
//       </p>

//       {/* ---------------- VIDEOS SECTION ---------------- */}
//       <label className="text-sm font-medium mt-6 mb-2 block">Product Videos</label>

//       <div className="grid grid-cols-3 gap-3">

//         {/* UPLOAD BOX */}
//         <label className="border-2 border-dashed rounded-lg h-28 cursor-pointer 
//                           flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50">
//           <input
//             type="file"
//             accept="video/*"
//             multiple
//             className="hidden"
//             onChange={handleVideoUpload}
//           />
//           <span className="text-2xl">🎥</span>
//           <p className="text-xs">Upload Videos</p>
//         </label>

//         {/* PREVIEW VIDEOS */}
//         {videos.map((vid, index) => (
//           <div key={index} className="relative">
//             <video
//               src={vid.preview}
//               className="rounded-lg object-cover w-full h-28 border"
//               controls
//             />
//             <button
//               onClick={() => removeVideo(index)}
//               className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm"
//             >
//               ×
//             </button>
//           </div>
//         ))}
//       </div>

//       <p className="text-xs text-gray-500 mt-2">
//         Upload multiple product videos (optional).
//       </p>
//     </div>
//   );
// }
import { useFormContext } from "react-hook-form";
import { useState, useEffect, useRef } from "react";

export default function ProductMediaUpload({ initialImages = [] }) {
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const { setValue, formState: { errors } } = useFormContext();
  const hasInitialized = useRef(false);
  const isUploading = useRef(false);

  // Initialize only once with initial images
  useEffect(() => {
    if (!hasInitialized.current && initialImages.length > 0) {
      console.log("Initializing ProductMediaUpload with:", initialImages);

      const imageObjects = initialImages.map((image) => {
        if (typeof image === 'string') {
          // URL from API
          return {
            url: image,
            preview: image,
            isUrl: true
          };
        } else if (image instanceof File) {
          // File object
          return {
            file: image,
            preview: URL.createObjectURL(image),
            isUrl: false
          };
        }
        return null;
      }).filter(Boolean);

      setImages(imageObjects);
      hasInitialized.current = true;
    }
  }, [initialImages]);

  // Handle image upload
  const handleImageUpload = (e) => {
    isUploading.current = true;
    const files = Array.from(e.target.files);

    const previews = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      isUrl: false
    }));

    const updated = [...images, ...previews];
    setImages(updated);

    // Only set value in form - don't pass it back as initialImages
    const allImages = updated.map((img) => {
      if (img.isUrl) {
        return img.url; // Keep URL string
      }
      return img.file; // Return File object
    });

    setValue("images", allImages, { shouldValidate: true });

    // Clear the file input
    e.target.value = '';
    isUploading.current = false;
  };

  // Remove image
  const removeImage = (index) => {
    const imageToRemove = images[index];

    // Clean up object URL if it's a blob URL
    if (!imageToRemove.isUrl && imageToRemove.preview) {
      URL.revokeObjectURL(imageToRemove.preview);
    }

    const updated = images.filter((_, i) => i !== index);
    setImages(updated);

    // Update form value
    const allImages = updated.map((img) => {
      if (img.isUrl) {
        return img.url;
      }
      return img.file;
    });

    setValue("images", allImages, { shouldValidate: true });
  };

  // Handle video upload
  const handleVideoUpload = (e) => {
    const files = Array.from(e.target.files);

    const previews = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));

    const updated = [...videos, ...previews];
    setVideos(updated);

    setValue("videos", updated.map((f) => f.file));
    e.target.value = '';
  };

  // Remove video
  const removeVideo = (index) => {
    const videoToRemove = videos[index];

    if (videoToRemove.preview) {
      URL.revokeObjectURL(videoToRemove.preview);
    }

    const updated = videos.filter((_, i) => i !== index);
    setVideos(updated);
    setValue("videos", updated.map((f) => f.file));
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      images.forEach((image) => {
        if (!image.isUrl && image.preview) {
          URL.revokeObjectURL(image.preview);
        }
      });
      videos.forEach((video) => {
        if (video.preview) {
          URL.revokeObjectURL(video.preview);
        }
      });
    };
  }, [images, videos]);

  return (
    <div className="col-span-4">
      {/* Images Section */}
      <label className="text-sm font-medium mb-2 block">Product Images</label>
      <div className="grid grid-cols-3 gap-3">
        {/* Upload Box */}
        <label className="border-2 border-dashed rounded-lg h-28 cursor-pointer flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50">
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

        {/* Preview Images */}
        {images.map((img, index) => (
          <div key={index} className="relative">
            <img
              src={img.preview}
              alt={`Product image ${index + 1}`}
              className="rounded-lg object-cover w-full h-28 border"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://via.placeholder.com/150?text=Image+Error";
              }}
            />
            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      {errors?.images && (
        <p className="text-red-500 text-sm mt-2">{errors.images.message}</p>
      )}

      <p className="text-xs text-gray-500 mt-2">
        {images.length} image(s) uploaded. {images.length === 0 && "Upload at least one image."}
      </p>

      {/* Videos Section */}
      <label className="text-sm font-medium mt-6 mb-2 block">Product Videos</label>
      <div className="grid grid-cols-3 gap-3">
        <label className="border-2 border-dashed rounded-lg h-28 cursor-pointer flex flex-col items-center justify-center text-gray-400 hover:bg-gray-50">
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

        {videos.map((vid, index) => (
          <div key={index} className="relative">
            <video
              src={vid.preview}
              className="rounded-lg object-cover w-full h-28 border"
              controls
            />
            <button
              type="button"
              onClick={() => removeVideo(index)}
              className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-sm hover:bg-red-600"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-2">
        Upload product videos (optional).
      </p>
    </div>
  );
}