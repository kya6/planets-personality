import { motion } from "framer-motion";
import ModelCanvas from "../three/ModelCanvas";

/** First ~1s of the site: shows the 3d.glb logo while the app boots. */
export default function LoadingScreen() {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#05060f]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6 } }}
    >
      <div className="h-56 w-56 sm:h-72 sm:w-72">
        <ModelCanvas
          url="/models/3d.glb"
          target={2.4}
          autoRotate={1.1}
          baseRotation={[Math.PI / 2, 0, 0]}
          spinAxis="z"
        />
      </div>
      <motion.div
        className="mt-6 flex items-center gap-1 text-white/60"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        <span className="text-base tracking-widest">يتم التحميل</span>
      </motion.div>
    </motion.div>
  );
}
