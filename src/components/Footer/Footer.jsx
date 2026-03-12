import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faGithub,
  faInstagram,
  faLinkedin,
  faTwitter,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <div className="bg-[var(--bg)] pt-">
      <footer className="relative bg-neutral-900 w-full   text-white pt-12 px-6 md:px-12 lg:px-24 rounded-t-3xl overflow-hidden">
        {/* grid */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12">
          {/* logo */}
          <div className="lg:col-span-3 space-y-6">
            <h2 className="text-2xl font-bold tracking-wide">DuoLead pro</h2>

            <p className="text-sm text-neutral-400 max-w-md leading-relaxed">
              {t("footer.description")}
            </p>

            {/* social icons */}
            <div className="flex gap-6 text-neutral-400 text-lg">
              <a href="#" className="hover:text-[var(--btn)] transition">
                <FontAwesomeIcon icon={faTwitter} />
              </a>

              <a href="#" className="hover:text-[var(--btn)] transition">
                <FontAwesomeIcon icon={faGithub} />
              </a>

              <a href="#" className="hover:text-[var(--btn)] transition">
                <FontAwesomeIcon icon={faLinkedin} />
              </a>

              <a href="#" className="hover:text-[var(--btn)] transition">
                <FontAwesomeIcon icon={faYoutube} />
              </a>

              <a href="#" className="hover:text-[var(--btn)] transition">
                <FontAwesomeIcon icon={faInstagram} />
              </a>
            </div>
          </div>

          {/* links */}
          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 gap-10">
            {/* Products */}
            <div>
              <h3 className="font-medium mb-4 text-sm">
                {t("footer.products")}
              </h3>

              <ul className="space-y-3 text-sm text-neutral-400">
                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.components")}
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.templates")}
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.icons")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Resources */}
            <div>
              <h3 className="font-medium mb-4 text-sm">
                {t("footer.resources")}
              </h3>

              <ul className="space-y-3 text-sm text-neutral-400">
                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.documentation")}
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.templates")}
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.components")}
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.blog")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="font-medium mb-4 text-sm">
                {t("footer.company")}
              </h3>

              <ul className="space-y-3 text-sm text-neutral-400">
                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.about")}
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.vision")}
                  </a>
                </li>

                <li className="flex items-center gap-2">
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.careers")}
                  </a>

                  <span className="text-[10px] px-2 py-[2px] rounded-full bg-[var(--btn)] text-green-300 border border-green-400">
                    {t("footer.hiring")}
                  </span>
                </li>

                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.privacy")}
                  </a>
                </li>

                <li>
                  <a href="#" className="hover:text-[var(--btn)] transition">
                    {t("footer.contact")}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* bottom */}
        <div className="mt-14 border-t border-neutral-700 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-neutral-500">
          <p>{t("footer.bottomLeft")}</p>
          <p>{t("footer.bottomRight")}</p>
        </div>

        {/* glow */}
        <div className="relative mt-12">
          <div
            className="absolute inset-x-0 bottom-0 mx-auto 
            w-full max-w-3xl h-64 
            bg-[var(--btn)] opacity-50 
            rounded-full blur-[140px] 
            pointer-events-none"
          />

          <h3
            className="
            pb-24
            text-center 
            font-extrabold 
            leading-[0.7] 
            text-transparent 
            text-[clamp(3rem,15vw,15rem)] 
            [-webkit-text-stroke:1px_#0D542B]
            "
          >
            DuoLead pro
          </h3>
        </div>
      </footer>
    </div>
  );
}
