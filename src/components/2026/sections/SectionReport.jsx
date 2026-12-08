import { useTranslation, Trans } from "react-i18next";
import { Link } from "react-router-dom";

const SectionReport = () => {
  const { t } = useTranslation();

  return (
    <div id="throwback" className="logo_section">
      <h3>
        {t("reportFromTheEvent")} <strong>_</strong>
      </h3>
      <div className="report">
        <Trans i18nKey="report2026" />
        <Link to="/2026/gallery">
          <button className="gallery-button">{t("gallery2026")}</button>
        </Link>
      </div>
    </div>
  );
};

export default SectionReport;
