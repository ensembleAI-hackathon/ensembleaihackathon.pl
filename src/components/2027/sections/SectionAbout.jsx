import { useTranslation, Trans } from "react-i18next";

const SectionAbout = () => {
  const { t } = useTranslation();

  const infoData = [
    { question: `${t("when")}`, answers: [`${t("exactHackathonDate27")}`] },
    {
      question: `${t("where")}`,
      answers: [`${t("warsaw")}`],
    },
    { question: `${t("team")}`, answers: [`${t("threeToFivePeople")}`] },
  ];

  return (
    <div id="about">
      <Trans i18nKey="aboutHackathonText27" />
      <div id="info">
        {infoData.map((item, index) => (
          <div key={index}>
            <div className="border"></div>
            <div className="round-img">
              <div className="flip-card-inner">
                <div className="flip-card-front">
                  <p>{item.question}</p>
                </div>
                <div className="flip-card-back">
                  <p>
                    {item.answers.map((answer, answerIndex) => (
                      <span key={answerIndex}>
                        {answer}
                        <br />
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SectionAbout;
