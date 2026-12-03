"use client";

import { motion, useReducedMotion } from "motion/react";
import HeroVideo from "./HeroVideo";
import styles from "./Hero.module.css";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/",
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/",
  },
  {
    label: "Deliveroo",
    href: "https://deliveroo.fr/",
  },
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const reveal = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 24,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0 : 1,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <section className={styles.hero} aria-label="Bienvenue chez Céleste">
      <HeroVideo />

      <div className={styles.content}>
        <motion.p
          className={styles.eyebrow}
          variants={reveal}
          initial="hidden"
          animate="visible"
        >
          RESTAURANT · ART DE RECEVOIR
        </motion.p>

        <motion.h1
          className={styles.title}
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          CÉLESTE
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          variants={reveal}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          L’art de recevoir, le goût de l’exception.
        </motion.p>
      </div>

      <motion.button
        type="button"
        className={styles.scrollIndicator}
        onClick={() =>
          window.scrollTo({
            top: window.scrollY + window.innerHeight * 0.85,
            behavior: shouldReduceMotion ? "instant" : "smooth",
          })
        }
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        aria-label="Défiler vers la suite du site"
      >
        <span>SCROLL TO DISCOVER</span>
        <motion.span
          className={styles.scrollLine}
          animate={shouldReduceMotion ? {} : { scaleY: [1, 0.45, 1] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.button>

      <nav className={styles.socials} aria-label="Retrouvez-nous">
        {socialLinks.map((social, index) => (
          <motion.a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: shouldReduceMotion ? 0 : 0.8 + index * 0.15,
              duration: shouldReduceMotion ? 0 : 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {social.label}
          </motion.a>
        ))}
      </nav>
    </section>
  );
}
