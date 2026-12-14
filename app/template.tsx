"use client";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const wipeColor: Record<string, string> = {
  "/work/bo": "#FF2E93",
  "/work/the-nest": "#FFDE59",
  "/work/citylegends": "#FF6A13",
  "/about": "#7CCCF5",
};

/** Runs on every route change: a colour wipe in the destination's theme, then the page fades up. */
export default function Template({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  return (
    <>
      <motion.div
        className="wipe"
        style={{ background: wipeColor[path] ?? "#111111" }}
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
        {children}
      </motion.div>
    </>
  );
}
