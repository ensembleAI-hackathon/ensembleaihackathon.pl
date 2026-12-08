import { useTranslation } from "react-i18next";

const SectionPartners = () => {
  const { t } = useTranslation();

  return (
    <div id="partners" className="logo_section">
      <h3>
        {t("partners")} &apos;27 <strong>_</strong>
      </h3>
      <div className="logo_mini">TBA</div>
    </div>
  );
};

export default SectionPartners;
