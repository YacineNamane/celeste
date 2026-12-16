"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import CurtainButton from "@/components/ui/CurtainButton";
import { motion, useReducedMotion } from "motion/react";
import styles from "./Newsletter.module.css";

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

const paragraphVariants = {
  hidden: {
    opacity: 0,
    clipPath: "inset(0 100% 0 0)",
  },
  visible: {
    opacity: 1,
    clipPath: "inset(0 0% 0 0)",
    transition: {
      duration: 1.2,
      delay: 0.55,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function Newsletter() {
  const shouldReduceMotion = useReducedMotion();
  const imageRef = useRef(null);
  const [imageRevealed, setImageRevealed] = useState(false);

  const initialState = shouldReduceMotion ? "visible" : "hidden";

  useEffect(() => {
    const imageElement = imageRef.current;

    if (!imageElement) return;

    if (shouldReduceMotion) {
      setImageRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setImageRevealed(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.15,
      },
    );

    observer.observe(imageElement);

    return () => observer.disconnect();
  }, [shouldReduceMotion]);

  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className={styles.section} aria-labelledby="newsletter-title">
      <div className={styles.layout}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>NEWSLETTER</span>

          <motion.h2
            id="newsletter-title"
            className={styles.title}
            initial={initialState}
            whileInView="visible"
            viewport={{ once: false, amount: 0.8 }}
          >
            <span className={styles.lineMask}>
              <motion.span
                className={styles.lineReveal}
                variants={upperLineVariants}
              >
                CÉLESTE, AU FIL
              </motion.span>
            </span>

            <span className={styles.lineMask}>
              <motion.span
                className={styles.lineReveal}
                variants={lowerLineVariants}
              >
                DES SAISONS.
              </motion.span>
            </span>
          </motion.h2>

          <motion.p
            className={styles.description}
            initial={initialState}
            whileInView="visible"
            viewport={{ once: true, amount: 0.8 }}
            variants={paragraphVariants}
          >
            Découvrez nos nouvelles créations, suivez l'actualité de nos maisons
            et soyez informé de nos prochains événements.
          </motion.p>

          <form className={styles.form} onSubmit={handleSubmit}>
            <label className={styles.inputLabel} htmlFor="newsletter-email">
              Votre adresse e-mail
            </label>

            <input
              className={styles.emailInput}
              id="newsletter-email"
              name="email"
              type="email"
              placeholder="nom@exemple.com"
              autoComplete="email"
              required
            />

            <CurtainButton type="submit" className={styles.submitButton}>
              S'INSCRIRE
            </CurtainButton>

            <label className={styles.consent}>
              <input type="checkbox" name="newsletter-consent" required />
              <span>
                J'accepte de recevoir les actualités de CÉLESTE par e-mail.
              </span>
            </label>

            <p className={styles.privacy}>
              Vous pourrez vous désinscrire à tout moment.
            </p>
          </form>
        </div>

        <div className={styles.imageColumn}>
          <div
            ref={imageRef}
            className={`${styles.imageReveal} ${
              imageRevealed ? styles.imageRevealed : ""
            }`}
          >
            <Image
              src="/images/newsletter/newsletter.webp"
              alt="Ambiance et univers des maisons CÉLESTE"
              fill
              sizes="(max-width: 640px) 100vw, 45vw"
              quality={90}
              className={styles.image}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
