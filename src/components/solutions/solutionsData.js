import {
  FaBrain,
  FaLaptopCode,
  FaCloud,
  FaShieldAlt,
  FaChartLine,
  FaUsers,
} from "react-icons/fa";

const solutionsData = [
  {
    id: 1,
    icon: FaBrain,
    title: "AI & Intelligent Automation",
    description:
      "Build AI-powered applications, automate workflows and leverage intelligent agents to improve operational efficiency and customer experience.",
    featured: true,
    badge: "Flagship",
    iconTone:
      "border-orange-200 bg-orange-50 text-[#F26522] group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
    accentBar: "from-[#F26522] via-[#EA580C] to-[#C81E2B]",
    dotColor: "bg-[#F26522]",
  },
  {
    id: 2,
    icon: FaLaptopCode,
    title: "Enterprise Software Development",
    description:
      "Develop secure, scalable and modern enterprise applications tailored to your organization's business processes and long-term objectives.",
    iconTone:
      "border-sky-200 bg-[#DFF2FF] text-[#0369A1] group-hover:border-[#0369A1] group-hover:bg-[#0369A1] group-hover:text-white",
    accentBar: "from-[#0369A1] via-sky-500 to-blue-600",
    dotColor: "bg-[#0369A1]",
  },
  {
    id: 3,
    icon: FaCloud,
    title: "Cloud & Digital Infrastructure",
    description:
      "Design cloud-first architectures, optimize infrastructure and accelerate digital transformation with secure cloud technologies.",
    iconTone:
      "border-indigo-200 bg-indigo-50 text-indigo-600 group-hover:border-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
    accentBar: "from-indigo-600 via-blue-500 to-sky-400",
    dotColor: "bg-indigo-600",
  },
  {
    id: 4,
    icon: FaShieldAlt,
    title: "Cybersecurity & Compliance",
    description:
      "Protect digital assets with enterprise-grade cybersecurity, governance and compliance strategies for modern organizations.",
    iconTone:
      "border-rose-200 bg-rose-50 text-[#C81E2B] group-hover:border-[#C81E2B] group-hover:bg-[#C81E2B] group-hover:text-white",
    accentBar: "from-[#C81E2B] via-rose-500 to-[#F26522]",
    dotColor: "bg-[#C81E2B]",
  },
  {
    id: 5,
    icon: FaChartLine,
    title: "Business & Technology Consulting",
    description:
      "Align technology with business goals through strategic consulting, transformation planning and innovation management.",
    iconTone:
      "border-emerald-200 bg-emerald-50 text-emerald-700 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    accentBar: "from-emerald-600 via-teal-500 to-[#0369A1]",
    dotColor: "bg-emerald-600",
  },
  {
    id: 6,
    icon: FaUsers,
    title: "Skilled Workforce Solutions",
    description:
      "Provide organizations with qualified professionals, workforce development programs and capability-building initiatives.",
    iconTone:
      "border-amber-200 bg-amber-50 text-amber-700 group-hover:border-[#F26522] group-hover:bg-[#F26522] group-hover:text-white",
    accentBar: "from-[#F26522] via-amber-500 to-[#0369A1]",
    dotColor: "bg-[#F26522]",
  },
];

export default solutionsData;