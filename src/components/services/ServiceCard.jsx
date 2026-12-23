import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaArrowRight, FaStar } from "react-icons/fa";

const ServiceCard = ({ service, index = 0 }) => {
  const Icon = service.icon;
  const isFlagship = service.id === 1 || Boolean(service.featured);
  const [imgFailed, setImgFailed] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border-2 bg-white shadow-[0_8px_24px_rgba(15,23,42,0.07)] transition-all duration-200 hover:shadow-[0_14px_32px_rgba(15,23,42,0.12)] ${
        isFlagship
          ? "border-[#C81E2B]"
          : "border-slate-300 hover:border-[#0369A1]"
      }`}
    >
      <div className="relative h-36 w-full overflow-hidden border-b border-slate-200 bg-slate-900">
        {service.portrait && !imgFailed ? (
          <>
            {!imgLoaded && (
              <div
                aria-hidden="true"
                className="absolute inset-0 animate-pulse bg-slate-800/80"
              />
            )}
            <img
              src={service.portrait}
              alt={`${service.title} track`}
              width={400}
              height={144}
              decoding="async"
              onLoad={() => setImgLoaded(true)}
              onError={() => setImgFailed(true)}
              className={`h-full w-full object-cover object-top transition-all duration-500 group-hover:scale-105 ${
                imgLoaded ? "opacity-100" : "opacity-0"
              }`}
            />
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0F172A] via-[#0369A1] to-[#F26522] text-white/85">
            {Icon && <Icon className="text-4xl" />}
          </div>
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/65 via-slate-950/15 to-transparent"
        />

        {service.badge && (
          <span
            className={`absolute left-3 top-3 rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white shadow-xs ${
              service.badgeColor || "bg-[#0369A1]"
            }`}
          >
            {service.badge}
          </span>
        )}

        {Icon && (
          <div className="absolute bottom-2.5 right-3 flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-slate-950/60 text-xs text-white backdrop-blur-xs">
            <Icon />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#0369A1]">
          {service.kicker}
        </span>

        <h3 className="font-display mt-1 text-base font-extrabold leading-snug text-slate-900 transition-colors duration-200 group-hover:text-[#0369A1]">
          {service.title}
        </h3>

        <p className="mt-1.5 flex-grow text-[13px] leading-5 text-slate-600 line-clamp-2">
          {service.description}
        </p>

        {Array.isArray(service.tags) && service.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {service.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-slate-200 bg-[#F8FAFC] px-2 py-0.5 text-[10.5px] font-semibold text-slate-700"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-800">
            <FaStar className="text-amber-500" />
            {service.rating}
          </span>

          <Link
            to={service.to || "/solutions"}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[#0369A1] transition-colors duration-200 group-hover:text-[#F26522]"
          >
            <span>Explore</span>
            <FaArrowRight className="text-[10px] transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ServiceCard;