"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { heroVideos, heroSettings } from "./hero.config";
import styles from "./Hero.module.css";

export default function HeroVideo() {
  const videoRef = useRef(null);
  const transitionTimer = useRef(null);

  const [activeVideo, setActiveVideo] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const shouldReduceMotion = useReducedMotion();
  const currentVideo = heroVideos[activeVideo];

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.load();
    }

    return () => {
      if (transitionTimer.current) {
        window.clearTimeout(transitionTimer.current);
      }
    };
  }, [activeVideo]);

  function handleVideoReady() {
    const video = videoRef.current;

    if (!video) return;

    video.play().catch(() => {});
    setIsTransitioning(false);
  }

  function handleVideoEnd() {
    if (isTransitioning) return;

    setIsTransitioning(true);

    transitionTimer.current = window.setTimeout(
      () => {
        setActiveVideo((current) => (current + 1) % heroVideos.length);
      },
      shouldReduceMotion ? 0 : heroSettings.transitionDuration * 1000,
    );
  }

  return (
    <div className={styles.video}>
      <div
        className={styles.videoBlurLayer}
        style={{
          filter: `blur(${heroSettings.videoBlur}px)`,
          opacity: heroSettings.videoOpacity,
        }}
      >
        <video
          ref={videoRef}
          key={currentVideo.id}
          className={styles.videoElement}
          src={currentVideo.src}
          autoPlay
          muted
          playsInline
          preload="auto"
          onCanPlay={handleVideoReady}
          onEnded={handleVideoEnd}
          aria-hidden="true"
        />
      </div>

      <div className={styles.videoOverlay} />

      <motion.div
        className={styles.transitionOverlay}
        animate={{ opacity: isTransitioning ? 1 : 0 }}
        transition={{
          duration: shouldReduceMotion ? 0 : heroSettings.transitionDuration,
          ease: "easeInOut",
        }}
      />
    </div>
  );
}
