import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      brand: {
        part1: "DuoLead",
        part2: "pro",
      },
      nav: {
        home: "Home",
        about: "About",
        services: "Services",
        contact: "Contact",
        contactCta: "Contact Us",
      },
      hero: {
        titleLine1: "We grow your revenue.",
        titleLine2: "Campaign-worthy ads that sell",
        titleLine3: "your product.",
        textLine1:
          "DuoLeadPro B.V. is your strategic partner for international lead generation, staffing and digital solutions.",
        textLine2:
          "We build bridges between talent and opportunities, worldwide.",
        cta: "Request a Proposal",
      },
      stats: {
        firstValue: "500+",
        firstDesc: "Successful global placements & completed projects",
        secondTitle: "Global Team",
        secondDesc: "Dedicated support on every continent",
        thirdValue: "100%",
        thirdDesc: "Performance transparency for every client",
        button: "Explore Now",
      },
      projects: {
        cards: [
          {
            title: "Creative Design",
            text: "Amazing service",
          },
          {
            title: "Professional Team",
            text: "Great collaboration",
          },
          {
            title: "High Quality",
            text: "Top results",
          },
          {
            title: "Trusted Partner",
            text: "You can trust us",
          },
          {
            title: "Great Support",
            text: "Perfect execution",
          },
          {
            title: "Top Results",
            text: "Highly recommended",
          },
        ],
      },
      testimonials: {
        highlight: "Highly recommended",
        roleMarketingTeam: "Marketing Team",
        roleHeadMarketing: "Head of Marketing",
        roleMarketingManager: "Marketing Manager",
        roleBrandManager: "Brand Manager",
        text:
          "Swools truly understands what we need and delivers strong, creative content consistently. We've got a smooth collaboration and it truly feels effortless. The team thinks strategically and knows our brand better like no other.",
      },
      footer: {
        description:
          "DuoLead pro helps you build faster by transforming your design vision into fully functional, production-ready UI components.",
        products: "Products",
        resources: "Resources",
        company: "Company",
        components: "Components",
        templates: "Templates",
        icons: "Icons",
        documentation: "Documentation",
        blog: "Blog",
        about: "About",
        vision: "Vision",
        careers: "Careers",
        hiring: "HIRING",
        privacy: "Privacy",
        contact: "Contact",
        bottomLeft: "© 2026 DuoLead pro Design",
        bottomRight: "All rights reserved.",
      },
    },
  },
  nl: {
    translation: {
      brand: {
        part1: "DuoLead",
        part2: "pro",
      },
      nav: {
        home: "Home",
        about: "Over ons",
        services: "Diensten",
        contact: "Contact",
        contactCta: "Neem contact op",
      },
      hero: {
        titleLine1: "We laten jouw omzet groeien.",
        titleLine2: "Campagnes die echt verkopen",
        titleLine3: "wat jij aanbiedt.",
        textLine1:
          "DuoLeadPro B.V. is jouw strategische partner voor internationale leadgeneratie, staffing en digitale oplossingen.",
        textLine2:
          "We slaan bruggen tussen talent en kansen, wereldwijd.",
        cta: "Vraag een voorstel aan",
      },
      stats: {
        firstValue: "500+",
        firstDesc:
          "Succesvolle internationale plaatsingen en afgeronde projecten",
        secondTitle: "Globaal team",
        secondDesc: "Toegewijde support op ieder continent",
        thirdValue: "100%",
        thirdDesc: "Volledige transparantie in prestaties voor elke klant",
        button: "Ontdek meer",
      },
      projects: {
        cards: [
          {
            title: "Creatief design",
            text: "Fantastische service",
          },
          {
            title: "Professioneel team",
            text: "Sterke samenwerking",
          },
          {
            title: "Hoge kwaliteit",
            text: "Topresultaten",
          },
          {
            title: "Betrouwbare partner",
            text: "Je kunt op ons rekenen",
          },
          {
            title: "Sterke support",
            text: "Perfecte uitvoering",
          },
          {
            title: "Topresultaten",
            text: "Zeer aanbevolen",
          },
        ],
      },
      testimonials: {
        highlight: "Zeer aanbevolen",
        roleMarketingTeam: "Marketingteam",
        roleHeadMarketing: "Hoofd Marketing",
        roleMarketingManager: "Marketingmanager",
        roleBrandManager: "Brandmanager",
        text:
          "Swools begrijpt precies wat we nodig hebben en levert steeds weer sterke, creatieve content. De samenwerking is soepel en voelt moeiteloos. Het team denkt strategisch mee en kent ons merk als geen ander.",
      },
      footer: {
        description:
          "DuoLead pro helpt je sneller te bouwen door jouw ontwerpvisie om te zetten in volledig functionele, productieklare UI-componenten.",
        products: "Producten",
        resources: "Resources",
        company: "Bedrijf",
        components: "Componenten",
        templates: "Templates",
        icons: "Iconen",
        documentation: "Documentatie",
        blog: "Blog",
        about: "Over ons",
        vision: "Visie",
        careers: "Vacatures",
        hiring: "WIJ ZOEKEN",
        privacy: "Privacy",
        contact: "Contact",
        bottomLeft: "© 2026 DuoLead pro Design",
        bottomRight: "Alle rechten voorbehouden.",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

