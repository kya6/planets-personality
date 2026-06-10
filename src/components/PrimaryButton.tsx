import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface PrimaryButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
}

/**
 * Figma "Button" component. Sharp-cornered rectangle, 24px white text.
 *   Default  -> translucent purple fill, #7230d0 border
 *   Variant2 -> solid #7230d0 (hover)
 * When disabled it falls back to the gray "Navigation" idle look.
 */
export default function PrimaryButton({
  children,
  onClick,
  disabled,
  type = "button",
}: PrimaryButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.02 }}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 400, damping: 24 }}
      className={`cursor-target flex h-[46px] w-full items-center justify-center border-2 text-[22px] leading-none transition-colors duration-200 sm:text-[24px] ${
        disabled
          ? "cursor-not-allowed border-figma-gray bg-figma-gray/20 text-white/50"
          : "border-figma-purple bg-figma-purple/20 text-white hover:bg-figma-purple"
      }`}
    >
      {children}
    </motion.button>
  );
}
