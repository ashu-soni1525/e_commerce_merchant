// ImageModal.jsx
export default function ImageModal({ isOpen, imageSrc, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100000]"
      onClick={onClose}
    >
      <img
        src={imageSrc}
        alt="Full View"
        className="max-w-[70%] max-h-[70%] rounded-lg shadow-lg"
      />
    </div>
  );
}
