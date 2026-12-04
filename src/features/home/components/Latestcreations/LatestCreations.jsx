"use client";

import Image from "next/image";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { useEffect, useRef } from "react";
import styles from "./LatestCreations.module.css";

const categoryLabels = {
  entree: "Entrée",
  plat: "Plat",
  dessert: "Dessert",
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: {
    opacity: 0,
    y: -45,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.2,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const TRANSITION_END = 0.3;

export default function LatestCreations({ dishes = [] }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 15,
    damping: 45,
    mass: 1.8,
  });

  useEffect(() => {
    const root = document.documentElement;
    const previousValue = root.style.getPropertyValue(
      "--home-background-progress",
    );
    const previousPriority = root.style.getPropertyPriority(
      "--home-background-progress",
    );

    const progress = shouldReduceMotion
      ? 0
      : Math.min(1, Math.max(0, smoothProgress.get() / TRANSITION_END));

    root.style.setProperty("--home-background-progress", `${progress * 100}%`);

    return () => {
      if (previousValue) {
        root.style.setProperty(
          "--home-background-progress",
          previousValue,
          previousPriority,
        );
      } else {
        root.style.removeProperty("--home-background-progress");
      }
    };
  }, [smoothProgress, shouldReduceMotion]);

  useMotionValueEvent(smoothProgress, "change", (value) => {
    if (shouldReduceMotion) return;

    const progress = Math.min(1, Math.max(0, value / TRANSITION_END));

    document.documentElement.style.setProperty(
      "--home-background-progress",
      `${progress * 100}%`,
    );
  });

  if (!dishes.length) return null;

  return (
    <section ref={sectionRef} className={styles.section}>
      <div className={styles.container}>
        <motion.header
          className={styles.header}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.1,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className={styles.eyebrow}>LA CARTE CÉLESTE</p>
          <h2 className={styles.title}>Dernières créations</h2>
        </motion.header>

        <motion.div
          className={styles.grid}
          variants={gridVariants}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {dishes.map((dish) => (
            <motion.article
              key={dish._id}
              className={styles.card}
              variants={shouldReduceMotion ? {} : cardVariants}
            >
              <div className={styles.imageWrapper}>
                {dish.image?.asset?.url && (
                  <Image
                    src={dish.image.asset.url}
                    alt={dish.image.alt || dish.name}
                    fill
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 25vw"
                    className={styles.image}
                  />
                )}
              </div>

              <div className={styles.cardDetails}>
                <div className={styles.cardHeading}>
                  <h3>{dish.name}</h3>
                  {typeof dish.price === "number" && (
                    <span>
                      {dish.price.toLocaleString("fr-FR", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}{" "}
                      €
                    </span>
                  )}
                </div>

                <p className={styles.category}>
                  {categoryLabels[dish.category] || ""}
                </p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
