import indiaFlag from "../../../assets/flags/india.svg";
import saudiFlag from "../../../assets/flags/saudi-arabia.svg";
import uaeFlag from "../../../assets/flags/uae.svg";
import qatarFlag from "../../../assets/flags/qatar.svg";
import omanFlag from "../../../assets/flags/oman.svg";
import kuwaitFlag from "../../../assets/flags/kuwait.svg";
import bahrainFlag from "../../../assets/flags/bahrain.svg";

import {
  FaMapMarkedAlt,
  FaHospital,
  FaGraduationCap,
  FaBuilding,
  FaUsers,
  FaGlobeAsia,
  FaHandshake,
} from "react-icons/fa";

const globalData = [
  {
    id: 1,
    code: "IN",
    flag: indiaFlag,
    country: "India",
    icon: FaBuilding,
    title: "Enterprise & Digital Transformation",
    description:
      "Delivering enterprise software, AI solutions, professional education, workforce development and strategic consulting across diverse industries.",
  },

  {
    id: 2,
    code: "SA",
    flag: saudiFlag,
    country: "Saudi Arabia",
    icon: FaHospital,
    title: "Healthcare & Workforce Solutions",
    description:
      "Supporting healthcare organizations and enterprises through intelligent workforce solutions, digital transformation and operational excellence.",
  },

  {
    id: 3,
    code: "AE",
    flag: uaeFlag,
    country: "United Arab Emirates",
    icon: FaGlobeAsia,
    title: "Innovation & Smart Business",
    description:
      "Helping organizations adopt AI, cloud technologies and enterprise solutions that improve efficiency and accelerate growth.",
  },

  {
    id: 4,
    code: "QA",
    flag: qatarFlag,
    country: "Qatar",
    icon: FaUsers,
    title: "Talent & Enterprise Services",
    description:
      "Providing skilled workforce solutions, consulting and technology services aligned with modern business needs.",
  },

  {
    id: 5,
    code: "OM",
    flag: omanFlag,
    country: "Oman",
    icon: FaGraduationCap,
    title: "Education & Professional Development",
    description:
      "Empowering institutions and organizations through professional education, research and digital capability building.",
  },

  {
    id: 6,
    code: "KW",
    flag: kuwaitFlag,
    country: "Kuwait",
    icon: FaHandshake,
    title: "Strategic Partnerships",
    description:
      "Building long-term collaborations through enterprise consulting, workforce solutions and technology-driven transformation.",
  },

  {
    id: 7,
    code: "BH",
    flag: bahrainFlag,
    country: "Bahrain",
    icon: FaMapMarkedAlt,
    title: "Regional Business Expansion",
    description:
      "Helping organizations strengthen regional operations through scalable technology, consulting and innovation-led strategies.",
  },
];

export default globalData;