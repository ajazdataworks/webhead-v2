import indiaFlag from "../../assets/flags/india.svg";
import saudiFlag from "../../assets/flags/saudi-arabia.svg";
import uaeFlag from "../../assets/flags/uae.svg";
import qatarFlag from "../../assets/flags/qatar.svg";
import omanFlag from "../../assets/flags/oman.svg";
import kuwaitFlag from "../../assets/flags/kuwait.svg";
import bahrainFlag from "../../assets/flags/bahrain.svg";

import {
  FaBuilding,
  FaHospital,
  FaGraduationCap,
  FaUsers,
  FaHandshake,
  FaGlobeAsia,
  FaMapMarkedAlt,
} from "react-icons/fa";

const globalData = [
  {
    id: 1,
    flag: indiaFlag,
    country: "India",
    icon: FaBuilding,
    title: "Enterprise Technology",
    description:
      "Delivering enterprise software, AI solutions, workforce development and professional education.",
  },
  {
    id: 2,
    flag: saudiFlag,
    country: "Saudi Arabia",
    icon: FaHospital,
    title: "Healthcare Solutions",
    description:
      "Supporting hospitals and enterprises through digital transformation and workforce services.",
  },
  {
    id: 3,
    flag: uaeFlag,
    country: "United Arab Emirates",
    icon: FaGlobeAsia,
    title: "Digital Innovation",
    description:
      "Helping organizations adopt AI, cloud computing and intelligent business solutions.",
  },
  {
    id: 4,
    flag: qatarFlag,
    country: "Qatar",
    icon: FaUsers,
    title: "Talent Solutions",
    description:
      "Providing skilled workforce and enterprise consulting services.",
  },
  {
    id: 5,
    flag: omanFlag,
    country: "Oman",
    icon: FaGraduationCap,
    title: "Professional Education",
    description:
      "Supporting institutions through education, research and capability development.",
  },
  {
    id: 6,
    flag: kuwaitFlag,
    country: "Kuwait",
    icon: FaHandshake,
    title: "Strategic Partnerships",
    description:
      "Creating long-term technology and workforce partnerships.",
  },
  {
    id: 7,
    flag: bahrainFlag,
    country: "Bahrain",
    icon: FaMapMarkedAlt,
    title: "Regional Expansion",
    description:
      "Helping businesses scale through consulting and digital transformation.",
  },
];

export default globalData;