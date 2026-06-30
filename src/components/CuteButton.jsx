const variants = {
  primary:
    "bg-berry text-white shadow-sm hover:bg-[#c9455e] focus-visible:outline-berry",
  secondary:
    "bg-mint text-white shadow-sm hover:bg-[#55a98e] focus-visible:outline-mint",
  neutral:
    "bg-white text-ink ring-1 ring-ink/10 hover:bg-[#fff1e6] focus-visible:outline-carrot",
  danger:
    "bg-[#fff0f0] text-[#b42334] ring-1 ring-[#f8b4b4] hover:bg-[#ffe1e1] focus-visible:outline-[#b42334]",
  ghost:
    "bg-transparent text-ink/75 hover:bg-white/70 focus-visible:outline-lilac"
};

export default function CuteButton({
  children,
  className = "",
  variant = "primary",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

