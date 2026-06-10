import { motion } from "framer-motion";

interface ChoiceCardProps {
  id: string;
  text: string;
  selected: boolean;
  onSelect: () => void;
  index: number;
}

/**
 * Figma "Choice" component. Sharp-cornered, badge on the right (RTL leading
 * side), 16px text. Three states:
 *   Default  -> translucent purple, #7230d0 border, white text + white badge
 *   Variant2 (hover)  -> white fill, black text + black badge
 *   Variant3 (chosen) -> solid #7230d0, white text, solid-white badge w/ purple letter
 */
export default function ChoiceCard({
  id,
  text,
  selected,
  onSelect,
  index,
}: ChoiceCardProps) {
  return (
    <motion.button
      onClick={onSelect}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 * index, duration: 0.35 }}
      whileTap={{ scale: 0.99 }}
      className={`cursor-target group flex min-h-[46px] w-full items-center gap-3 border-2 px-2 py-1 transition-colors duration-150 ${
        selected
          ? "border-figma-purple bg-figma-purple text-white"
          : "border-figma-purple bg-figma-purple/20 text-white hover:border-white hover:bg-white hover:text-black"
      }`}
    >
      {/* letter badge (right side in RTL) */}
      <span
        className={`flex h-8 w-8 flex-none items-center justify-center border-2 text-[16px] leading-none transition-colors duration-150 ${
          selected
            ? "border-white bg-white text-figma-purple"
            : "border-white text-white group-hover:border-black group-hover:bg-transparent group-hover:text-black"
        }`}
      >
        {id}
      </span>
      <span className="flex-1 pr-1 text-right text-[15px] leading-tight sm:text-[16px]">
        {text}
      </span>
    </motion.button>
  );
}
