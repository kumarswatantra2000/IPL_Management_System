import { useEffect } from "react";

const PageContainer = ({ title, children, className = "" }) => {
  useEffect(() => {
    if (title) {
      document.title = `${title} | IPL Management System`;
    }
  }, [title]);

  return (
    <div className={`page-container px-4 py-8 max-w-7xl mx-auto ${className}`}>
      {title && (
        <h1 className="text-3xl font-bold mb-6">{title}</h1>
      )}
      <div className="page-content">{children}</div>
    </div>
  );
};

export default PageContainer;
