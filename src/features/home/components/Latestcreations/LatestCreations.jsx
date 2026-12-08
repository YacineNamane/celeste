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

export default function LatestCreations({ dishes = [] }) {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 55%", "start 45%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    mass: 0.2,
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
      : Math.min(1, Math.max(0, smoothProgress.get()));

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

    const progress = Math.min(1, Math.max(0, value));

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
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <p className={styles.eyebrow}>
            <span className={styles.wordMask}>
              <motion.span
                className={styles.wordReveal}
                variants={{
                  hidden: { y: "-100%" },
                  visible: {
                    y: "0%",
                    transition: {
                      duration: 1,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                NOTRE
              </motion.span>
            </span>{" "}
            <span className={styles.wordMask}>
              <motion.span
                className={styles.wordReveal}
                variants={{
                  hidden: { y: "100%" },
                  visible: {
                    y: "0%",
                    transition: {
                      duration: 1,
                      delay: 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                CARTE
              </motion.span>
            </span>
          </p>

          <h2 className={styles.title}>
            <span className={styles.wordMask}>
              <motion.span
                className={styles.wordReveal}
                variants={{
                  hidden: { y: "100%" },
                  visible: {
                    y: "0%",
                    transition: {
                      duration: 1,
                      delay: 0.2,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                Dernières
              </motion.span>
            </span>{" "}
            <span className={styles.wordMask}>
              <motion.span
                className={styles.wordReveal}
                variants={{
                  hidden: { y: "-100%" },
                  visible: {
                    y: "0%",
                    transition: {
                      duration: 1,
                      delay: 0.32,
                      ease: [0.22, 1, 0.36, 1],
                    },
                  },
                }}
              >
                Créations
              </motion.span>
            </span>
          </h2>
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
                    unoptimized
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 25vw"
                    className={styles.image}
                  />
                )}
              </div>

              <div className={styles.cardDetails}>
                <div className={styles.cardHeading}>
                  <h3>{dish.name}</h3>
                  {typeof dish.price === "number" && (
                    <p className={styles.category}>
                      {categoryLabels[dish.category] || ""}
                    </p>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
