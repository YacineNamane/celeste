"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import CurtainButton from "@/components/ui/CurtainButton";
import styles from "./DailyDish.module.css";

const LENS_ZOOM = 1.5;

const titleWords = [
  { text: "Le plat", className: "" },
  { text: "du jour.", className: styles.titleAccent },
];

const titleVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const wordVariants = {
  hidden: {
    y: "110%",
  },
  visible: {
    y: "0%",
    transition: {
      duration: 1,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

export default function DailyDish({ post }) {
  const sectionRef = useRef(null);
  const lensRef = useRef(null);
  const lensImageRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 65,
    damping: 22,
    mass: 0.4,
  });

  const imageY = useTransform(
    smoothProgress,
    [0, 0.45, 1],
    shouldReduceMotion ? [0, 0, 0] : [110, 0, -35],
  );

  const imageOpacity = useTransform(
    smoothProgress,
    [0, 0.3],
    shouldReduceMotion ? [1, 1] : [0, 1],
  );

  const textY = useTransform(
    smoothProgress,
    [0, 0.45, 1],
    shouldReduceMotion ? [0, 0, 0] : [65, 0, -20],
  );

  const textOpacity = useTransform(
    smoothProgress,
    [0, 0.3],
    shouldReduceMotion ? [1, 1] : [0, 1],
  );

  function handleImagePointerMove(event) {
    if (event.pointerType === "touch") return;

    const wrapper = event.currentTarget;
    const lens = lensRef.current;
    const lensImage = lensImageRef.current;

    if (!lens || !lensImage || !post.imageUrl) return;

    const bounds = wrapper.getBoundingClientRect();
    const x = Math.max(
      0,
      Math.min(1, (event.clientX - bounds.left) / bounds.width),
    );
    const y = Math.max(
      0,
      Math.min(1, (event.clientY - bounds.top) / bounds.height),
    );

    const lensSize = lens.offsetWidth;
    const lensCenter = lensSize / 2;

    lens.style.left = `${x * bounds.width}px`;
    lens.style.top = `${y * bounds.height}px`;
    lens.style.opacity = "1";

    lensImage.style.width = `${bounds.width * LENS_ZOOM}px`;
    lensImage.style.height = `${bounds.height * LENS_ZOOM}px`;
    lensImage.style.left = `${lensCenter - x * bounds.width * LENS_ZOOM}px`;
    lensImage.style.top = `${lensCenter - y * bounds.height * LENS_ZOOM}px`;
  }

  function handleImagePointerLeave() {
    if (lensRef.current) {
      lensRef.current.style.opacity = "0";
    }
  }

  if (!post) return null;

  return (
    <section ref={sectionRef} id="plat-du-jour" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          className={styles.imageWrapper}
          initial={{
            scale: shouldReduceMotion ? 1 : 1.4,
            opacity: shouldReduceMotion ? 1 : 0,
          }}
          whileInView={{
            scale: 1,
            opacity: 1,
          }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 1.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ y: imageY }}
          onPointerMove={handleImagePointerMove}
          onPointerLeave={handleImagePointerLeave}
        >
          {post.imageUrl && (
            <>
              <Image
                src={post.imageUrl}
                alt="Le plat du jour chez CÉLESTE"
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 58vw"
                className={styles.image}
              />

              <div
                ref={lensRef}
                className={styles.imageLens}
                aria-hidden="true"
              >
                <Image
                  ref={lensImageRef}
                  src={post.imageUrl}
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 100vw, 58vw"
                  className={styles.imageLensImage}
                  draggable={false}
                />
              </div>
            </>
          )}
        </motion.div>

        <motion.div
          className={styles.details}
          style={{ y: textY, opacity: textOpacity }}
        >
          <span className={styles.eyebrow}>À DÉCOUVRIR</span>

          <motion.h2
            className={styles.title}
            variants={titleVariants}
            initial={shouldReduceMotion ? "visible" : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
          >
            {titleWords.map((word) => (
              <span className={styles.titleWordMask} key={word.text}>
                <motion.span
                  className={`${styles.titleWord} ${word.className}`}
                  variants={wordVariants}
                >
                  {word.text}
                </motion.span>
              </span>
            ))}
          </motion.h2>

          {post.permalink && (
            <motion.div
              className={styles.instagramButton}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.9, delay: 1.5 }}
            >
              <CurtainButton
                href={post.permalink}
                target="_blank"
                rel="noopener noreferrer"
              >
                Découvrir le plat sur Instagram
              </CurtainButton>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
