export function ProductCard({
  image = "https://images.unsplash.com/photo-1600180758890-6b94519a8ba3?w=1200&q=80&auto=format&fit=crop",
  name = "SuperOmega 3",
  title = "High Potency Fish Oil Capsules",
  rounded = "3xl",
  className = "",
}) {
  const roundedClass = {
    sm: "rounded-sm",
    md: "rounded-md",
    lg: "rounded-lg",
    xl: "rounded-xl",
    "2xl": "rounded-2xl",
    "3xl": "rounded-3xl",
    full: "rounded-full",
  }[rounded] || "rounded-3xl";

  return (
    <div
      className={`group relative bg-gradient-to-br from-white to-gray-50 shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:shadow-[0_25px_60px_rgba(0,0,0,0.12)] transition-all duration-700 overflow-hidden ${roundedClass} max-w-md mx-auto ${className}`}
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${roundedClass}`}>
        <img
          src={image}
          alt={name}
          className={`w-full h-96 object-cover ${roundedClass} transition-transform duration-700 group-hover:scale-105`}
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-70 group-hover:opacity-60 transition-opacity duration-700" />
      </div>

      {/* Text Content */}
      <div className="absolute bottom-6 left-6 right-6 text-white">
        <h3 className="text-lg font-light tracking-wide opacity-90">{title}</h3>
        <p className="text-2xl font-semibold tracking-tight leading-snug">
          {name}
        </p>
      </div>

      {/* Subtle border glow */}
      <div className="absolute inset-0 border border-white/10 group-hover:border-white/30 transition duration-700 rounded-3xl"></div>
    </div>
  );
}
