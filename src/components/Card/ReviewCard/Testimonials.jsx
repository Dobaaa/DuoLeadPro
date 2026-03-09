import "./testimonials.css";
import { useTranslation } from "react-i18next";

const people = [
  {
    name: "Team Saint Remy",
    roleKey: "roleMarketingTeam",
    img: "https://i.pravatar.cc/80?img=1",
  },
  {
    name: "Marc Goudzwaard",
    roleKey: "roleHeadMarketing",
    img: "https://i.pravatar.cc/80?img=2",
  },
  {
    name: "Tijmen Kelzers",
    roleKey: "roleMarketingManager",
    img: "https://i.pravatar.cc/80?img=3",
  },
  {
    name: "Colin van Wonderen",
    roleKey: "roleBrandManager",
    img: "https://i.pravatar.cc/80?img=4",
  },
];

export default function Testimonials() {
  const { t } = useTranslation();

  const data = people.map((p) => ({
    ...p,
    role: t(`testimonials.${p.roleKey}`),
    highlight: t("testimonials.highlight"),
    text: t("testimonials.text"),
  }));
  return (
    <section className="testimonials ">
      <div className="columns  ">
        {[1, 2, 3, 4].map((col, i) => (
          <div key={i} className="column ">
            <div className={`scroll ${i % 2 === 0 ? "up" : "down"}`}>
              {[...data, ...data].map((item, idx) => (
                <div className="card" key={idx}>
                  <div className="quote text-8xl font-bold">“</div>

                  <div className="user flex items-start gap-2.5">
                    <img
                      className="w-[47px] h-[47px] rounded-full "
                      src={item.img}
                      alt=""
                    />
                    <div>
                      <h4>{item.name}</h4>
                      <span>{item.role}</span>
                    </div>
                  </div>
                  <h2 className="text-[20px] font-bold py-3 ">
                    {item.highlight}
                  </h2>
                  <div className="divider"></div>

                  <p className="text">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
