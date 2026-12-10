"use client";

import { useRef } from "react";
import CurtainButton from "@/components/ui/CurtainButton";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import styles from "./ReservationExperience.module.css";

const upperLineVariants = {
  hidden: { y: "100%" },
  visible: {
    y: "0%",
    transition: {
      duration: 1,
      delay: 0.15,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const lowerLineVariants = {
  hidden: { y: "-100%" },
  visible: {
    y: "0%",
    transition: {
      duration: 1,
      delay: 0.3,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function ReservationExperience() {
  const sectionRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const videoWidth = useTransform(
    scrollYProgress,
    [0, 0.48, 0.9],
    ["22vw", "54vw", "100vw"],
  );

  const videoHeight = useTransform(
    scrollYProgress,
    [0, 0.48, 0.9],
    ["54vh", "70vh", "100svh"],
  );

  const videoTop = useTransform(scrollYProgress, [0, 0.9], ["60%", "50%"]);

  const contentOpacity = useTransform(scrollYProgress, [0.76, 0.9], [0, 1]);

  const contentVisibility = useTransform(
    scrollYProgress,
    [0, 0.759, 0.76, 1],
    ["hidden", "hidden", "visible", "visible"],
  );

  const videoFrameStyle = shouldReduceMotion
    ? {
        width: "100vw",
        height: "100svh",
        top: "50%",
      }
    : {
        width: videoWidth,
        height: videoHeight,
        top: videoTop,
      };

  return (
    <section
      ref={sectionRef}
      className={styles.section}
      aria-label="Réserver une table chez Céleste"
    >
      <div className={styles.stickyStage}>
        <motion.h2
          className={styles.introTitle}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: false, amount: 0.8 }}
        >
          <span className={styles.wordMask}>
            <motion.span
              className={styles.wordReveal}
              variants={upperLineVariants}
            >
              AU RYTHME DE
            </motion.span>
          </span>

          <span className={styles.wordMask}>
            <motion.span
              className={styles.wordReveal}
              variants={lowerLineVariants}
            >
              VOS ENVIES.
            </motion.span>
          </span>
        </motion.h2>

        <motion.div className={styles.videoFrame} style={videoFrameStyle}>
          <video
            className={styles.video}
            src="/videos/herov4.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          />

          <motion.div
            className={styles.reservationContent}
            style={{
              opacity: shouldReduceMotion ? 1 : contentOpacity,
              visibility: shouldReduceMotion ? "visible" : contentVisibility,
            }}
          >
            <h2 className={styles.reservationTitle}>UNE TABLE VOUS ATTEND.</h2>

            <CurtainButton href="/reservation">
              RÉSERVER UNE TABLE
            </CurtainButton>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
