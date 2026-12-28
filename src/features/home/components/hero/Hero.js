"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react";
import HeroVideo from "./HeroVideo";
import styles from "./Hero.module.css";

const SESSION_KEY = "celeste-intro-played";
const INTRO_EVENT = "celeste:intro-state";

const cities = [
  { id: "paris", name: "Paris", x: "47%", y: "28%" },
  { id: "strasbourg", name: "Strasbourg", x: "75%", y: "37%" },
  { id: "lyon", name: "Lyon", x: "50%", y: "76%" },
  { id: "bordeaux", name: "Bordeaux", x: "22%", y: "66%" },
  { id: "nice", name: "Nice", x: "73%", y: "68%" },
];

const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/" },
  { label: "TikTok", href: "https://www.tiktok.com/" },
  { label: "Deliveroo", href: "https://deliveroo.fr/" },
];

const flashTransition = {
  duration: 0.48,
  ease: [0.22, 1, 0.36, 1],
};

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const [sessionReady, setSessionReady] = useState(false);
  const [showIntro, setShowIntro] = useState(false);
  const [activeCity, setActiveCity] = useState(null);
  const [scratchLetters, setScratchLetters] = useState([]);

  useEffect(() => {
    const alreadyPlayed = sessionStorage.getItem(SESSION_KEY);

    if (!alreadyPlayed) {
      sessionStorage.setItem(SESSION_KEY, "true");
      setShowIntro(true);
    }

    const letters = [0, 1, 2, 3, 4, 5, 6];
    const shuffled = [...letters].sort(() => Math.random() - 0.5);

    setScratchLetters(shuffled.slice(0, 3));
    setSessionReady(true);
  }, []);

  useEffect(() => {
    if (!sessionReady) return;

    window.dispatchEvent(
      new CustomEvent(INTRO_EVENT, {
        detail: { visible: showIntro },
      }),
    );
  }, [sessionReady, showIntro]);

  useEffect(() => {
    if (!sessionReady || !showIntro) return;

    const timeout = window.setTimeout(
      () => setShowIntro(false),
      shouldReduceMotion ? 700 : 3400,
    );

    return () => window.clearTimeout(timeout);
  }, [sessionReady, showIntro, shouldReduceMotion]);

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

  const heroVisible = sessionReady && !showIntro;

  return (
    <section className={styles.hero} aria-label="Bienvenue chez Céleste">
      <HeroVideo />

      <motion.div
        className={styles.content}
        initial="hidden"
        animate={heroVisible ? "visible" : "hidden"}
      >
        <motion.p className={styles.eyebrow} variants={reveal}>
          RESTAURANT · ART DE RECEVOIR
        </motion.p>

        <motion.h1
          className={styles.title}
          variants={reveal}
          transition={{ delay: 0.2 }}
        >
          CÉLESTE
        </motion.h1>

        <motion.p
          className={styles.subtitle}
          variants={reveal}
          transition={{ delay: 0.4 }}
        >
          L’art de recevoir, le goût de l’exception.
        </motion.p>
      </motion.div>

      <LayoutGroup id="celeste-intro-stars">
        <AnimatePresence>
          {sessionReady && showIntro && (
            <motion.div
              key="celeste-intro"
              className={styles.intro}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{
                opacity: 0,
                transition: { duration: 0.65, ease: "easeInOut" },
              }}
            >
              <div className={styles.introComposition}>
                <div className={styles.introStars}>
                  {cities.map((city) => (
                    <motion.span
                      key={city.id}
                      layoutId={`celeste-star-${city.id}`}
                      className={styles.introStar}
                      transition={{
                        layout: {
                          duration: shouldReduceMotion ? 0 : 1.4,
                          ease: [0.22, 1, 0.36, 1],
                        },
                      }}
                    >
                      ✧
                    </motion.span>
                  ))}
                </div>

                <div className={styles.introWordStage}>
                  <motion.span
                    className={styles.introFlashBlack}
                    initial={{ opacity: 0 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: [0, 1, 1, 0] }
                    }
                    transition={{
                      ...flashTransition,
                      delay: 0.05,
                      times: [0, 0.25, 0.7, 1],
                    }}
                  >
                    CÉLESTE
                  </motion.span>

                  <motion.span
                    className={styles.introFlashWhite}
                    initial={{ opacity: 0 }}
                    animate={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: [0, 1, 1, 0] }
                    }
                    transition={{
                      ...flashTransition,
                      delay: 0.38,
                      times: [0, 0.25, 0.7, 1],
                    }}
                  >
                    CÉLESTE
                  </motion.span>

                  <motion.span
                    className={styles.introFlashOutline}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.55,
                      ease: [0.22, 1, 0.36, 1],
                      delay: 0.71,
                    }}
                  >
                    {"CÉLESTE".split("").map((letter, index) => {
                      const hasScratch = scratchLetters.includes(index);

                      return (
                        <span
                          key={`${letter}-${index}`}
                          className={
                            hasScratch ? styles.scratchLetter : undefined
                          }
                          data-letter={letter}
                          style={
                            hasScratch
                              ? {
                                  "--scratch-delay": `${index * 0.17}s`,
                                }
                              : undefined
                          }
                        >
                          {letter}
                        </span>
                      );
                    })}
                  </motion.span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {heroVisible && (
          <div className={styles.cityPins} aria-label="Nos maisons">
            {cities.map((city) => (
              <motion.button
                key={city.id}
                layoutId={`celeste-star-${city.id}`}
                type="button"
                className={`${styles.cityPin} ${
                  activeCity === city.id ? styles.cityPinActive : ""
                }`}
                style={{ left: city.x, top: city.y }}
                data-city={city.name}
                aria-label={`Maison Céleste — ${city.name}`}
                aria-pressed={activeCity === city.id}
                onClick={() =>
                  setActiveCity((current) =>
                    current === city.id ? null : city.id,
                  )
                }
                transition={{
                  layout: {
                    duration: shouldReduceMotion ? 0 : 1.4,
                    ease: [0.22, 1, 0.36, 1],
                  },
                }}
              >
                ✧
              </motion.button>
            ))}
          </div>
        )}
      </LayoutGroup>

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
        animate={{ opacity: heroVisible ? 1 : 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        aria-label="Défiler vers la suite du site"
      >
        <motion.span
          className={styles.scrollLine}
          animate={
            shouldReduceMotion || !heroVisible ? {} : { scaleY: [1, 0.45, 1] }
          }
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
            animate={{
              opacity: heroVisible ? 1 : 0,
              y: heroVisible ? 0 : shouldReduceMotion ? 0 : 12,
            }}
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
