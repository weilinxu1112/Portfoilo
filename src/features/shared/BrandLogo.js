function BrandLogo({ size = "md" }) {
  const text = size === "sm" ? "text-sm" : "text-base";
  return (
    <div className={`inline-flex items-center gap-2 font-medium ${text}`}>
      <span className="text-gray-700">wang</span>
      <span className="w-1.5 h-1.5 rounded-full bg-lochmara-500"></span>
      <span className="text-gray-700">zhang</span>
    </div>
  );
}

export default BrandLogo;
