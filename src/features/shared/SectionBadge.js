function SectionBadge({ icon: Icon, children }) {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-lochmara-100 text-lochmara-500 text-sm font-medium">
      {Icon && <Icon className="w-4 h-4" />}
      <span>{children}</span>
    </div>
  );
}

export default SectionBadge;
