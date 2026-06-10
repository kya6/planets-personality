import { motion } from "framer-motion";
import type { ReactNode } from "react";

interface NavButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
}

/**
 * Figma "Navigation" component. Sharp-cornered, 24px white text. Three states:
 *   Default  (disabled) -> gray fill rgba(64,64,64,0.2) + #404040 border
 *   Variant2 (enabled)  -> translucent purple + #7230d0 border
 *   Variant3 (hover)    -> solid #7230d0
 */
export default function NavButton({
  children,
  onClick,
  disabled,
}: NavButtonProps) {
  if (disabled) {
    return (
      <button
        disabled
        className="flex h-[46px] min-w-[120px] cursor-not-allowed items-center justify-center border-2 border-figma-gray bg-figma-gray/20 px-5 text-[22px] leading-none text-white/50 sm:min-w-[140px] sm:text-[24px]"
      >
        {children}
      </button>
    );
  }
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className="cursor-target flex h-[46px] min-w-[120px] items-center justify-center border-2 border-figma-purple bg-figma-purple/20 px-5 text-[22px] leading-none text-white transition-colors duration-200 hover:bg-figma-purple sm:min-w-[140px] sm:text-[24px]"
    >
      {children}
    </motion.button>
  );
}
