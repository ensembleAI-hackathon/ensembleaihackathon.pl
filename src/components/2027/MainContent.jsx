import SectionMain from "./sections/SectionMain";
import SectionAbout from "./sections/SectionAbout";
import SectionAdmins from "../2026/sections/SectionAdmins";
import SectionTimeline from "./sections/SectionTimeline";
import SectionPartners from "./sections/SectionPartners";
import SectionWrapper from "../SectionWrapper";

const MainContent2027 = () => {
  return (
    <main>
      <SectionWrapper direction="fade-down">
        <SectionMain />
      </SectionWrapper>
      <SectionWrapper direction="fade-right">
        <SectionAbout />
      </SectionWrapper>
      <SectionWrapper direction="fade-left">
        <SectionTimeline />
      </SectionWrapper>
      <SectionWrapper direction="fade-right">
        <SectionPartners />
      </SectionWrapper>
      <SectionWrapper direction="fade-up">
        <SectionAdmins />
      </SectionWrapper>
    </main>
  );
};

export default MainContent2027;
