const SectionHeading = ({ level = 2, children, className = "" }) => {
  const Tag = `h${level}`;
  const sizeClasses = {
    1: "text-3xl",
    2: "text-2xl",
    3: "text-xl",
    4: "text-lg",
  };

  return (
    <Tag className={`font-semibold mb-4 ${sizeClasses[level] || "text-base"} ${className}`}>
      {children}
    </Tag>
  );
};

export default SectionHeading;
