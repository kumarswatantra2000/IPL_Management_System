import { PageContainer, SectionHeading, PAGE_TITLES } from "../shared";

const LandingPage = () => {
  return (
    <PageContainer title={PAGE_TITLES.landing}>
      <SectionHeading level={2}>
        Your one-stop platform for IPL tournament management
      </SectionHeading>
      <p className="text-gray-400">
        Manage teams, players, matches, auctions, and news all in one place.
      </p>
    </PageContainer>
  );
};

export default LandingPage;
