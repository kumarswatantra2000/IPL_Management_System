import { Link } from "react-router-dom";
import { PageContainer, PAGE_TITLES } from "../shared";

const NotFound = () => {
  return (
    <PageContainer title={PAGE_TITLES.notFound}>
      <p className="text-gray-400 mb-4">
        The page you are looking for does not exist.
      </p>
      <Link to="/" className="text-blue-400 hover:text-blue-300 underline">
        Go back to Home
      </Link>
    </PageContainer>
  );
};

export default NotFound;
