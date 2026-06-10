import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}

/**
 * Figma "Card" component — the centered panel used on every screen.
 * 2px #7230d0 border, purple→gray→purple gradient, soft white glow, sharp
 * corners.
 */
export default function Card({ children, className = "" }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98, y: -12 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className={`fig-card w-full max-w-[749px] px-6 py-10 sm:px-14 sm:py-12 ${className}`}
    >
      {children}
    </motion.div>
  );
}
