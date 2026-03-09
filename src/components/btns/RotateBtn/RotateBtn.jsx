import "./RotateBtn.css";
import { useTranslation } from "react-i18next";

function RotateBtn() {
  const { t } = useTranslation();
  return <button className="button">{t("hero.cta")}</button>;
}

export default RotateBtn;
