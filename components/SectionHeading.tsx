"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  kicker,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  kicker?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <motion.p
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        className="eyebrow mb-4 flex items-center gap-3"
        style={align === "center" ? { justifyContent: "center" } : undefined}
      >
        <span className="inline-block h-px w-10 bg-f1red" />
        {eyebrow}
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.8, ease: [0.2, 0.7, 0.2, 1] }}
        className="display text-[clamp(2.4rem,7vw,5.5rem)]"
      >
        {title}
      </motion.h2>
      {kicker && (
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 }}
          className="mt-5 max-w-2xl text-lg text-silver/80"
        >
          {kicker}
        </motion.p>
      )}
    </div>
  );
}
