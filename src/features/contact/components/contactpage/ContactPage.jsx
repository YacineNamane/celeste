"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import styles from "./ContactPage.module.css";

const information = [
  {
    number: "01",
    title: "CONTACT",
    subtitle: "GENERAL ENQUIRIES",
    description:
      "Une question ou une demande ? Notre équipe est à votre écoute.",
    links: [
      {
        label: "E-mail",
        value: "contact@celeste.fr",
        href: "mailto:contact@celeste.fr",
      },
      {
        label: "Téléphone",
        value: "+33 (0)1 00 00 00 00",
        href: "tel:+33100000000",
      },
    ],
  },
  {
    number: "02",
    title: "RECRUTEMENT",
    subtitle: "JOIN OUR TEAM",
    description:
      "Nous sommes toujours intéressés par les personnes passionnées par leur métier.",
    links: [
      {
        label: "Candidature",
        value: "Nous écrire",
        href: "mailto:recrutement@celeste.fr",
      },
    ],
  },
  {
    number: "03",
    title: "SOCIALS",
    subtitle: "FOLLOW US",
    description: "Retrouvez les actualités et les coulisses de CÉLESTE.",
    links: [
      {
        label: "Instagram",
        value: "@celeste",
        href: "https://www.instagram.com/",
      },
    ],
  },
];

export default function ContactPage() {
  const sceneRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start start", "end end"],
  });

  const textX = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    ["0vw", "14vw", "22vw"],
  );

  const textY = useTransform(
    scrollYProgress,
    [0, 0.65, 1],
    ["0vh", "-18vh", "-35vh"],
  );

  const textRotate = useTransform(scrollYProgress, [0, 0.65, 1], [0, 3.2, 5]);

  const photoX = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    ["0vw", "19vw", "30vw"],
  );

  const photoY = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    ["0vh", "-10vh", "-18vh"],
  );

  const photoRotate = useTransform(
    scrollYProgress,
    [0, 0.55, 1],
    [0, 2.8, 4.5],
  );

  const filterX = useTransform(
    scrollYProgress,
    [0, 0.4, 1],
    ["0vw", "11vw", "35vw"],
  );

  const filterY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    ["0vh", "-25vh", "-45vh"],
  );

  const filterRotate = useTransform(scrollYProgress, [0, 0.7, 1], [0, 1, 2]);

  const titleY = useTransform(scrollYProgress, [0, 0.35], ["0%", "-110%"]);

  const detailsY = useTransform(scrollYProgress, [0.05, 0.4], ["0%", "-110%"]);

  const curtainTextY = useTransform(
    scrollYProgress,
    [0.48, 0.88],
    ["35%", "0%"],
  );

  const textMotion = {
    x: reduceMotion ? "0vw" : textX,
    y: reduceMotion ? "0vh" : textY,
    rotate: reduceMotion ? 0 : textRotate,
  };

  const photoMotion = {
    x: reduceMotion ? "0vw" : photoX,
    y: reduceMotion ? "0vh" : photoY,
    rotate: reduceMotion ? 0 : photoRotate,
  };

  const filterMotion = {
    x: reduceMotion ? "0vw" : filterX,
    y: reduceMotion ? "0vh" : filterY,
    rotate: reduceMotion ? 0 : filterRotate,
  };

  return (
    <main className={styles.page}>
      <section ref={sceneRef} className={styles.sceneTrack}>
        <div className={styles.scene}>
          <div className={styles.background}>
            <Image
              src="/images/contact/background.jpg"
              alt=""
              fill
              priority
              sizes="100vw"
              className={styles.backgroundImage}
            />
          </div>

          <motion.div className={styles.textPanel} style={textMotion}>
            <div className={styles.panelTop}>
              <span>/CONTACT</span>
              <span>CÉLESTE / FRANCE</span>
            </div>

            <div className={styles.titlePosition}>
              <div className={styles.textMask}>
                <motion.h1 style={{ y: reduceMotion ? "0%" : titleY }}>
                  Let&apos;s talk
                </motion.h1>
              </div>
            </div>

            <div className={styles.panelBottom}>
              <div className={styles.contactDetails}>
                <div className={styles.detailMask}>
                  <div>
                    <span className={styles.detailLabel}>
                      /GENERAL ENQUIRIES
                    </span>
                    <a href="mailto:contact@celeste-restaurant.fr">
                      contact@celeste-restaurant.fr
                    </a>
                    <a href="tel:+33184802640">+33 (0)1 84 80 26 40</a>
                  </div>
                </div>

                <div className={styles.detailMask}>
                  <div>
                    <span className={styles.detailLabel}>/ADDRESS</span>
                    <div className={styles.addressDetails}>
                      CÉLESTE — Maison &amp; Siège social
                      <br />
                      18 avenue Matignon
                      <br />
                      75008 Paris
                      <br />
                      France
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div className={styles.photoPanel} style={photoMotion}>
            <div className={styles.photoFrame}>
              <Image
                src="/images/contact/MainContact.jpg"
                alt="Photographie d'une femme au téléphone"
                fill
                priority
                sizes="(max-width: 640px) 85vw, 48vw"
                className={styles.photo}
              />
            </div>
          </motion.div>

          <motion.div className={styles.redFilter} style={filterMotion}>
            <span>CÉLESTE</span>
            <span>LET&apos;S CONNECT</span>
          </motion.div>
        </div>

        <section
          className={styles.curtain}
          aria-label="Présentation et contact"
        >
          <div className={styles.curtainContent}>
            <div className={styles.curtainLabel}>
              <span>/REACH OUT</span>
              <span>CÉLESTE / FRANCE</span>
            </div>

            <div className={styles.curtainTextMask}>
              <motion.p
                style={{
                  y: reduceMotion ? "0%" : curtainTextY,
                }}
              >
                If you are excited to collaborate with CÉLESTE, feel totally
                free to get in touch. We&apos;d love to chat about what you got
                cooking. Give us a bell or shoot us an email. The details of the
                best person to get in touch with can be found below.
              </motion.p>
            </div>

            <div className={styles.information}>
              <div className={styles.informationHeader}>
                <span>03 — GET IN TOUCH</span>
                <span>WE WOULD LOVE TO HEAR FROM YOU</span>
              </div>

              <div className={styles.informationGrid}>
                {information.map((item) => (
                  <article
                    className={styles.informationColumn}
                    key={item.number}
                  >
                    <div className={styles.columnTop}>
                      <span>{item.number}</span>
                      <span>{item.subtitle}</span>
                    </div>

                    <h2>{item.title}</h2>

                    <p className={styles.columnDescription}>
                      {item.description}
                    </p>

                    <div className={styles.columnLinks}>
                      {item.links.map((link) => (
                        <a
                          href={link.href}
                          key={link.label}
                          target={
                            link.href.startsWith("http") ? "_blank" : undefined
                          }
                          rel={
                            link.href.startsWith("http")
                              ? "noreferrer"
                              : undefined
                          }
                        >
                          <span>{link.label}</span>
                          <span>{link.value}</span>
                        </a>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

              <footer className={styles.informationFooter}>
                <span>CÉLESTE</span>
                <span>PARIS — FRANCE</span>
                <span>© {new Date().getFullYear()}</span>
              </footer>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
