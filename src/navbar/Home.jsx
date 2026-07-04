import { PageContainer, SectionHeading, PAGE_TITLES } from "../shared";

const Home = () => {
  return (
    <PageContainer title={PAGE_TITLES.home}>
      <SectionHeading level={2}>Welcome to the IPL Dashboard</SectionHeading>
      <p className="text-gray-400">
        Select a section from the navigation to get started.
      </p>
    </PageContainer>
  );
};

export default Home;
