import React, { useEffect } from "react";

const ReviewModal = ({ isOpen, data, onClose }) => {
  const { review, rating, fullName, reviewDate, images } = data || {};

  console.log("review data", data);

  // Close modal on ESC key
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
      document.body.style.overflow = "hidden"; // Prevent scrolling
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <span
          key={i}
          className={`text-lg ${
            i < rating ? "text-yellow-500" : "text-gray-300"
          }`}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  if (!isOpen || !review) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative z-10 w-full max-w-3xl bg-white rounded-2xl overflow-hidden shadow-2xl transform transition-all duration-300 scale-100">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-gray-800 hover:text-gray-600 transition-colors p-3"
          aria-label="Close modal"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {/* Review Content */}
        <div className="p-8 space-y-6 mt-10">
          {/* Reviewer Name and Date */}
          <div className="flex justify-between items-center mb-4">
            <p className="text-lg font-semibold text-gray-800">{fullName}</p>
            <div className="text-sm text-gray-500">
              Reviewed on: {new Date(reviewDate).toLocaleDateString()}
            </div>
          </div>

          {/* Review Rating */}
          <div className="flex items-center space-x-2 mb-6">
            <span className="text-sm font-medium text-gray-600">Rating:</span>
            <div className="flex">{renderStars(rating)}</div>
          </div>

          {/* Review Description */}
          <div className="p-6 bg-gray-100 rounded-lg shadow-md">
            <p className="text-sm text-gray-800">{review}</p>
          </div>

          {/* Images Section */}
          {images && images.length > 0 && (
            <div>
              <h3 className="text-md font-semibold text-gray-800 mb-2">
                Images
              </h3>
              <div className="grid grid-cols-3 gap-4">
                {images.map((img, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-lg shadow-md"
                  >
                    <img
                      src={img}
                      alt={`review-img`}
                      className="w-full h-auto object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Close Button */}
        <div className="flex justify-center mb-6">
          <button
            onClick={onClose}
            className="px-8 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-all duration-200 font-medium shadow-lg"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewModal;
