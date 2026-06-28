import {
  FaMicrochip,
  FaUsers,
  FaChartLine,
} from "react-icons/fa";

const industriesData = [
  {
    id: 1,

    title: "Technology & Digital Transformation",

    icon: FaMicrochip,

    description:
      "Helping organizations modernize operations through AI, enterprise software, cloud infrastructure, cybersecurity and intelligent automation to improve efficiency, security and long-term business growth.",

    services: [
      "AI & Digital Solutions",
      "Enterprise Software",
      "Cloud Infrastructure",
      "Cybersecurity",
      "ERP & Business Automation",
    ],
  },

  {
    id: 2,

    title: "Workforce & Operational Excellence",

    icon: FaUsers,

    description:
      "Connecting organizations with qualified professionals and workforce solutions that strengthen operations, improve productivity and support sustainable business expansion across India and the GCC region.",

    services: [
      "Healthcare Recruitment",
      "Engineering Workforce",
      "Hospitality Workforce",
      "Facility Management",
    ],
  },

  {
    id: 3,

    title: "Research, Education & Business Advisory",

    icon: FaChartLine,

    description:
      "Supporting organizations through professional education, research, strategic consulting and innovation to enable informed decisions and future-ready business transformation.",

    services: [
      "Professional Education",
      "Research & Innovation",
      "Strategic Consulting",
      "Government Projects",
      "Manufacturing",
      "Retail",
      "Logistics",
    ],
  },
];

export default industriesData;