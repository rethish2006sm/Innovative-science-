import { motion, useReducedMotion } from "framer-motion";
import { useLocation } from "react-router-dom";
import youtubeLogo from "../assets/youtubelogo.webp";

const Quickresponse = () => {
  const location = useLocation();
  const reduceMotion = useReducedMotion();

  if (location.pathname !== "/") return null;

  return (
    <motion.a
      href="https://www.youtube.com/@rethishsir"
      target="_blank"
      rel="noreferrer"
      whileHover={reduceMotion ? undefined : { scale: 1.08, y: -3 }}
      whileTap={reduceMotion ? undefined : { scale: 0.92 }}
      className="fixed bottom-[calc(20px+env(safe-area-inset-bottom,0px))] right-5 z-[140] grid h-14 w-14 place-items-center rounded-full border-[3px] border-white bg-gradient-to-br from-red-500 via-pink-500 to-orange-400 shadow-[0_10px_30px_-6px_rgba(239,68,68,.65),0_0_22px_rgba(236,72,153,.35)] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-pink-300/70 sm:bottom-7 sm:right-7 sm:h-16 sm:w-16 lg:hidden"
      aria-label="Open YouTube"
      title="Open YouTube"
    >
      <img
        src={youtubeLogo}
        alt=""
        aria-hidden="true"
        className="h-8 w-8 object-contain sm:h-9 sm:w-9"
      />
    </motion.a>
  );
};

export default Quickresponse;
