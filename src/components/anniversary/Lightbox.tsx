import { useEffect } from "react";

export function Lightbox({ src, onClose }: { src: string | null; onClose: () => void }) {
  useEffect(() => {
    const h = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  if (!src) return null;
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
    >
      <img src={src} alt="memory" className="max-h-[90vh] max-w-full rounded-2xl shadow-2xl glow-rose" />
      <button
        onClick={onClose}
        className="absolute right-4 top-4 rounded-full glass px-4 py-2 text-sm text-white"
      >
        Close ✕
      </button>
    </div>
  );
}