"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import SplitType from "split-type";
import { motion, useReducedMotion } from "motion/react";
import styles from "./OurHouses.module.css";

const houses = [
  {
    id: "paris",
    name: "CÉLESTE",
    city: "Paris",
    address: "18 rue des Maisons Dorées, 75003 Paris",
    image: "/images/maisons/BT1.webp",
    alt: "Maison CÉLESTE à Paris",
  },
  {
    id: "lyon",
    name: "CÉLESTE",
    city: "Lyon",
    address: "7 rue des Augustins, 69002 Lyon",
    image: "/images/maisons/BT2.webp",
    alt: "Maison CÉLESTE à Lyon",
  },
  {
    id: "bordeaux",
    name: "CÉLESTE",
    city: "Bordeaux",
    address: "24 passage des Vignes, 33000 Bordeaux",
    image: "/images/maisons/BT3.webp",
    alt: "Maison CÉLESTE à Bordeaux",
  },
  {
    id: "strasbourg",
    name: "CÉLESTE",
    city: "Strasbourg",
    address: "11 rue des Tanneurs, 67000 Strasbourg",
    image: "/images/maisons/BT4.webp",
    alt: "Maison CÉLESTE à Strasbourg",
  },
  {
    id: "nice",
    name: "CÉLESTE",
    city: "Nice",
    address: "16 avenue des Orangers, 06000 Nice",
    image: "/images/maisons/BT5.webp",
    alt: "Maison CÉLESTE à Nice",
  },
];

const lineVariants = {
  hidden: {
    clipPath: "inset(100% 0 0 0)",
  },
  visible: {
    clipPath: "inset(0% 0 0 0)",
    transition: {
      duration: 1.1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const imageVariants = {
  hidden: {
    opacity: 0,
    scale: 1.035,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      duration: 1.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function EditorialText({ shouldReduceMotion }) {
  const paragraphRef = useRef(null);

  useLayoutEffect(() => {
    const paragraph = paragraphRef.current;

    if (!paragraph) return;

    let split;
    let intersectionObserver;
    let resizeObserver;
    let animations = [];
    let lastWidth = 0;
    let hasRevealed = false;
    let disposed = false;

    const getLines = () => paragraph.querySelectorAll(":scope > .line");

    const buildLines = () => {
      if (disposed) return;

      const width = Math.round(
        paragraph.parentElement.getBoundingClientRect().width,
      );

      if (!width || width === lastWidth) return;

      lastWidth = width;

      animations.forEach((animation) => animation.cancel());
      animations = [];

      split?.revert();

      split = new SplitType(paragraph, {
        types: "lines",
        tagName: "div",
      });

      getLines().forEach((line) => {
        line.style.display = "block";
        line.style.width = "100%";
        line.style.textAlign = "left";
        line.style.clipPath =
          shouldReduceMotion || hasRevealed ? "none" : "inset(100% 0 0 0)";
      });
    };

    const revealLines = () => {
      if (hasRevealed || disposed) return;

      hasRevealed = true;

      getLines().forEach((line, index) => {
        if (shouldReduceMotion) {
          line.style.clipPath = "none";
          return;
        }

        const animation = line.animate(
          [{ clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)" }],
          {
            duration: 1100,
            delay: index * 120,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "forwards",
          },
        );

        animations.push(animation);
      });

      intersectionObserver?.disconnect();
    };

    buildLines();

    if (!shouldReduceMotion) {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            revealLines();
          }
        },
        { threshold: 0.15 },
      );

      intersectionObserver.observe(paragraph);
    }

    resizeObserver = new ResizeObserver(() => {
      buildLines();
    });

    resizeObserver.observe(paragraph.parentElement);

    document.fonts?.ready.then(() => {
      if (disposed) return;

      lastWidth = 0;
      buildLines();
    });

    return () => {
      disposed = true;

      intersectionObserver?.disconnect();
      resizeObserver?.disconnect();

      animations.forEach((animation) => animation.cancel());

      split?.revert();
    };
  }, [shouldReduceMotion]);

  return (
    <div className={styles.editorialText}>
      <motion.div
        className={`${styles.lineMask} ${styles.lineRight}`}
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={lineVariants}
      >
        DE PARIS À NICE,
      </motion.div>

      <p ref={paragraphRef} className={styles.editorialParagraph}>
        CÉLESTE PREND VIE{" "}
        <span className={styles.connector}>
          <span>À TRAVERS</span>
        </span>{" "}
        CINQ ADRESSES. CHACUNE POSSÈDE{" "}
        <span className={styles.connector}>
          <span>SON</span>
        </span>{" "}
        CARACTÈRE, SON ATMOSPHÈRE ET SA PROPRE MANIÈRE DE VOUS ACCUEILLIR.{" "}
        <span className={styles.connector}>
          <span>RETROUVEZ-NOUS</span>
        </span>{" "}
        PARTOUT EN FRANCE.
      </p>
    </div>
  );
}

function HouseInformation({ house }) {
  return (
    <figcaption className={styles.information}>
      <div className={styles.houseHeading}>
        <h3>{house.name}</h3>
        <span>{house.city}</span>
      </div>
      <p>{house.address}</p>
    </figcaption>
  );
}

function HouseImage({ house, className, delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <figure className={className}>
      <motion.div
        className={styles.imageWrapper}
        variants={imageVariants}
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        transition={{
          delay: shouldReduceMotion ? 0 : delay,
        }}
      >
        <Image
          src={house.image}
          alt={house.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 65vw, 67vw"
          quality={95}
          className={styles.image}
        />
      </motion.div>

      <HouseInformation house={house} />
    </figure>
  );
}

export default function OurHouses() {
  const [paris, lyon, bordeaux, strasbourg, nice] = houses;
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className={styles.section} id="nos-maisons">
      <header className={styles.introduction}>
        <EditorialText shouldReduceMotion={shouldReduceMotion} />
      </header>

      <div className={styles.gallery}>
        <div className={styles.featuredRow}>
          <HouseImage
            house={paris}
            className={styles.featuredHouse}
            delay={0}
          />

          <HouseImage
            house={lyon}
            className={styles.secondaryHouse}
            delay={0.15}
          />
        </div>

        <div className={styles.secondaryRow}>
          {[bordeaux, strasbourg, nice].map((house, index) => (
            <HouseImage
              key={house.id}
              house={house}
              className={styles.standardHouse}
              delay={index * 0.12}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
