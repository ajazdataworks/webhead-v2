import {
  FaHeartbeat,
  FaGraduationCap,
  FaUniversity,
  FaBuilding,
  FaShoppingBag,
  FaIndustry,
  FaPlaneDeparture,
  FaHotel,
  FaHome,
  FaLeaf,
  FaTruck,
  FaRocket,
} from "react-icons/fa";

const industriesData = [
  {
    id: 1,
    title: "Healthcare",
    icon: FaHeartbeat,
    description:
      "AI-powered healthcare systems, hospital automation, telemedicine and patient engagement solutions.",
  },
  {
    id: 2,
    title: "Education",
    icon: FaGraduationCap,
    description:
      "Smart learning platforms, LMS development, virtual classrooms and digital education ecosystems.",
  },
  {
    id: 3,
    title: "Banking & Finance",
    icon: FaUniversity,
    description:
      "Secure fintech platforms, digital banking, fraud detection and financial analytics solutions.",
  },
  {
    id: 4,
    title: "Government",
    icon: FaBuilding,
    description:
      "Citizen-centric digital services, e-governance platforms and smart public administration systems.",
  },
  {
    id: 5,
    title: "Retail",
    icon: FaShoppingBag,
    description:
      "E-commerce, POS systems, inventory management and personalized shopping experiences.",
  },
  {
    id: 6,
    title: "Manufacturing",
    icon: FaIndustry,
    description:
      "Industry 4.0, IoT monitoring, production automation and predictive maintenance.",
  },
  {
    id: 7,
    title: "Travel & Tourism",
    icon: FaPlaneDeparture,
    description:
      "Booking platforms, destination management, travel automation and AI concierge solutions.",
  },
  {
    id: 8,
    title: "Hospitality",
    icon: FaHotel,
    description:
      "Hotel management systems, guest engagement platforms and smart hospitality solutions.",
  },
  {
    id: 9,
    title: "Real Estate",
    icon: FaHome,
    description:
      "Property portals, CRM solutions, virtual property tours and sales automation.",
  },
  {
    id: 10,
    title: "Energy",
    icon: FaLeaf,
    description:
      "Renewable energy monitoring, smart grids, sustainability dashboards and analytics.",
  },
  {
    id: 11,
    title: "Logistics",
    icon: FaTruck,
    description:
      "Fleet management, route optimization, warehouse automation and supply chain visibility.",
  },
  {
    id: 12,
    title: "Startups",
    icon: FaRocket,
    description:
      "End-to-end MVP development, AI integration, cloud deployment and product scaling.",
  },
];

export default industriesData;