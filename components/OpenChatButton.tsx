"use client";

interface OpenChatButtonProps {
  label: string;
}

export default function OpenChatButton({ label }: OpenChatButtonProps) {
  function handleClick() {
    window.dispatchEvent(new CustomEvent("pb4l:open-chat"));
  }

  return (
    <button
      onClick={handleClick}
      className="bg-transparent border border-white/50 text-white text-sm font-black tracking-[0.15em] uppercase px-8 py-4 hover:border-[#c9a84c] hover:text-[#c9a84c] transition-all duration-200"
    >
      {label} →
    </button>
  );
}
