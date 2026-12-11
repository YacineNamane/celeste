"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import teamMembers from "@/data/teamMembers";
import SplitType from "split-type";
import { useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Team.module.css";

function TeamHeading({ shouldReduceMotion }) {
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    const title = titleRef.current;

    if (!title || shouldReduceMotion) return;

    let split;
    let observer;
    let animations = [];
    let disposed = false;

    const animateTitle = () => {
      if (disposed || !split) return;

      animations = Array.from(title.querySelectorAll(".line")).map(
        (line, index) =>
          line.animate(
            [
              {
                opacity: 0,
                transform: "translate3d(0, 28px, 0)",
                filter: "blur(5px)",
              },
              {
                opacity: 1,
                transform: "translate3d(0, 0, 0)",
                filter: "blur(0px)",
              },
            ],
            {
              duration: 1050,
              delay: index * 160,
              easing: "cubic-bezier(0.22, 1, 0.36, 1)",
              fill: "both",
            },
          ),
      );

      observer?.disconnect();
    };

    const prepareTitle = async () => {
      await document.fonts.ready;

      if (disposed) return;

      split = new SplitType(title, {
        types: "lines",
      });

      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            animateTitle();
          }
        },
        { threshold: 0.35 },
      );

      observer.observe(title);
    };

    prepareTitle();

    return () => {
      disposed = true;
      observer?.disconnect();
      animations.forEach((animation) => animation.cancel());
      split?.revert();
    };
  }, [shouldReduceMotion]);

  return (
    <div className={styles.introduction}>
      <h2 ref={titleRef} id="team-title" className={styles.title}>
        TEAM
        <br />
        CÉLESTE
      </h2>

      <span className={styles.introductionLabel}>NOTRE ÉQUIPE</span>
    </div>
  );
}

export default function Team() {
  const carouselRef = useRef(null);
  const progressRef = useRef(null);

  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);

  const shouldReduceMotion = useReducedMotion();

  const updateCarouselState = useCallback(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    const maxScroll = carousel.scrollWidth - carousel.clientWidth;
    const currentScroll = carousel.scrollLeft;

    const progress =
      maxScroll > 0
        ? Math.min(100, Math.max(0, (currentScroll / maxScroll) * 100))
        : 100;

    if (progressRef.current) {
      progressRef.current.style.transform = `scaleX(${progress / 100})`;
    }

    setCanScrollPrevious(currentScroll > 2);
    setCanScrollNext(currentScroll < maxScroll - 2);
  }, []);

  useLayoutEffect(() => {
    const carousel = carouselRef.current;

    if (!carousel) return;

    updateCarouselState();

    const resizeObserver = new ResizeObserver(updateCarouselState);

    resizeObserver.observe(carousel);

    return () => resizeObserver.disconnect();
  }, [updateCarouselState]);

  const scrollCarousel = useCallback(
    (direction) => {
      const carousel = carouselRef.current;

      if (!carousel) return;

      const firstCard = carousel.querySelector("[data-team-card]");

      if (!firstCard) return;

      const cardWidth = firstCard.getBoundingClientRect().width;
      const gap = Number.parseFloat(getComputedStyle(carousel).columnGap) || 0;

      carousel.scrollBy({
        left: direction * (cardWidth + gap),
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    },
    [shouldReduceMotion],
  );

  return (
    <section className={styles.section} aria-labelledby="team-title">
      <div className={styles.layout}>
        <div className={styles.sidebar}>
          <TeamHeading shouldReduceMotion={shouldReduceMotion} />

          <div className={styles.navigation}>
            <button
              type="button"
              className={styles.arrow}
              onClick={() => scrollCarousel(-1)}
              disabled={!canScrollPrevious}
              aria-label="Membres précédents"
            >
              <span aria-hidden="true">
                <ChevronLeft size={20} strokeWidth={1} />
              </span>
            </button>

            <button
              type="button"
              className={styles.arrow}
              onClick={() => scrollCarousel(1)}
              disabled={!canScrollNext}
              aria-label="Membres suivants"
            >
              <span aria-hidden="true">
                <ChevronRight size={20} strokeWidth={1} />
              </span>
            </button>
          </div>
        </div>

        <div className={styles.galleryArea}>
          <div
            ref={carouselRef}
            className={styles.carousel}
            onScroll={updateCarouselState}
          >
            {teamMembers.map((member, index) => (
              <article key={member.id} className={styles.member} data-team-card>
                <div className={styles.portrait}>
                  <Image
                    src={member.image}
                    alt={member.alt}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 42vw, 24vw"
                    priority={index < 3}
                    className={styles.portraitImage}
                  />
                </div>

                <div className={styles.memberInformation}>
                  <p className={styles.category}>{member.category}</p>
                  <h3 className={styles.name}>{member.name}</h3>
                  <p className={styles.role}>{member.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className={styles.galleryFooter}>
          <div className={styles.progressTrack} aria-hidden="true">
            <span ref={progressRef} className={styles.progressBar} />
          </div>
        </div>
      </div>
    </section>
  );
}
