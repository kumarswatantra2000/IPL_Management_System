import { APP_NAME } from "../shared";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p>&copy; {currentYear} {APP_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
