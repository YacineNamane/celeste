"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import CurtainButton from "@/components/ui/CurtainButton";
import ReservationModal from "../ReservationModal/ReservationModal";
import styles from "./ReservationForm.module.css";
export default function ReservationFrom() {
  const [isOpen, setIsOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <main className={styles.hero}>
      <video
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/videos/herov4.mp4" type="video/mp4" />
      </video>

      <div className={styles.overlay} />

      <div className={styles.content}>
        <motion.p
          className={styles.eyebrow}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          CÉLESTE
        </motion.p>

        <motion.h1
          className={styles.title}
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Une table vous attend.
        </motion.h1>

        <motion.p
          className={styles.description}
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          Choisissez votre maison et préparons votre venue.
        </motion.p>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
        >
          <CurtainButton onClick={() => setIsOpen(true)}>
            Commencer votre réservation
          </CurtainButton>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && <ReservationModal onClose={() => setIsOpen(false)} />}
      </AnimatePresence>
    </main>
  );
}
