"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import BookingDetails from "../BookingDetails/BookingDetails";
import styles from "./ReservationModal.module.css";

export default function ReservationModal({ onClose }) {
  const [status, setStatus] = useState("form");
  const [reservation, setReservation] = useState(null);

  const modalRef = useRef(null);
  const scrollbarTrackRef = useRef(null);
  const scrollbarThumbRef = useRef(null);
  const dragRef = useRef(null);

  const statusRef = useRef(status);
  const scrollPosition = useRef(0);
  const timeoutRef = useRef(null);

  const reduceMotion = useReducedMotion();

  statusRef.current = status;

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    scrollPosition.current = window.scrollY;

    const previousBodyStyles = {
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      overflow: body.style.overflow,
    };

    const previousHtmlOverflow = html.style.overflow;

    html.style.overflow = "hidden";

    body.style.position = "fixed";
    body.style.top = `-${scrollPosition.current}px`;
    body.style.left = "0";
    body.style.right = "0";
    body.style.width = "100%";
    body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape" && statusRef.current !== "loading") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(timeoutRef.current);

      Object.assign(body.style, previousBodyStyles);
      html.style.overflow = previousHtmlOverflow;

      window.scrollTo(0, scrollPosition.current);
    };
  }, [onClose]);

  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.scrollTop = 0;
    }
  }, [status]);

  useEffect(() => {
    const modal = modalRef.current;
    const track = scrollbarTrackRef.current;
    const thumb = scrollbarThumbRef.current;

    if (!modal || !track || !thumb) return;

    const updateScrollbar = () => {
      const maxScroll = modal.scrollHeight - modal.clientHeight;
      const trackHeight = track.clientHeight;

      if (maxScroll <= 0 || trackHeight <= 0) {
        track.style.opacity = "0";
        return;
      }

      track.style.opacity = "1";

      const thumbHeight = Math.min(
        trackHeight,
        Math.max(28, (modal.clientHeight / modal.scrollHeight) * trackHeight),
      );

      const maxThumbTop = trackHeight - thumbHeight;
      const thumbTop = (modal.scrollTop / maxScroll) * maxThumbTop;

      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translateY(${thumbTop}px)`;
    };

    const resizeObserver = new ResizeObserver(updateScrollbar);

    modal.addEventListener("scroll", updateScrollbar, { passive: true });
    resizeObserver.observe(modal);

    const bodyContent = modal.querySelector(`.${styles.body}`);

    if (bodyContent) {
      resizeObserver.observe(bodyContent);
    }

    updateScrollbar();

    return () => {
      modal.removeEventListener("scroll", updateScrollbar);
      resizeObserver.disconnect();
    };
  }, []);

  const handleThumbPointerDown = (event) => {
    const modal = modalRef.current;

    if (!modal) return;

    event.preventDefault();

    dragRef.current = {
      pointerY: event.clientY,
      scrollTop: modal.scrollTop,
    };

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleThumbPointerMove = (event) => {
    const modal = modalRef.current;
    const track = scrollbarTrackRef.current;
    const thumb = scrollbarThumbRef.current;

    if (!modal || !track || !thumb || !dragRef.current) return;

    const maxScroll = modal.scrollHeight - modal.clientHeight;
    const maxThumbTop = track.clientHeight - thumb.offsetHeight;

    if (maxScroll <= 0 || maxThumbTop <= 0) return;

    const deltaY = event.clientY - dragRef.current.pointerY;

    const targetScroll =
      dragRef.current.scrollTop + (deltaY / maxThumbTop) * maxScroll;

    const nestedLenis = Lenis.get(modal);

    if (nestedLenis) {
      nestedLenis.scrollTo(targetScroll, { immediate: true });
    } else {
      modal.scrollTop = targetScroll;
    }
  };

  const handleThumbPointerUp = () => {
    dragRef.current = null;
  };

  const handleSubmit = (values) => {
    setReservation(values);
    setStatus("loading");

    timeoutRef.current = window.setTimeout(() => {
      setStatus("confirmed");
    }, 1800);
  };

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget && status !== "loading") {
      onClose();
    }
  };

  const formatDate = (date) =>
    new Intl.DateTimeFormat("fr-FR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date(`${date}T12:00:00`));

  return (
    <motion.div
      className={styles.backdrop}
      onMouseDown={handleBackdropClick}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.25 }}
    >
      <motion.section
        ref={modalRef}
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="reservation-modal-title"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
        transition={{ duration: reduceMotion ? 0 : 0.3 }}
      >
        <header className={styles.header}>
          <div>
            <p className={styles.eyebrow}>CÉLESTE</p>

            <h2 id="reservation-modal-title" className={styles.title}>
              {status === "confirmed" ? "Votre Demande" : "Votre Réservation"}
            </h2>
          </div>

          {status !== "loading" && (
            <button
              className={styles.closeButton}
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre"
            >
              <span />
              <span />
            </button>
          )}
        </header>

        <div className={styles.body}>
          <AnimatePresence mode="wait">
            {status === "form" && (
              <motion.div
                key="form"
                initial={reduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <BookingDetails onSubmit={handleSubmit} />
              </motion.div>
            )}

            {status === "loading" && (
              <motion.div
                key="loading"
                className={styles.state}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className={styles.loader} />
                <h3>Nous préparons votre demande</h3>
                <p>Un instant, s'il vous plaît.</p>
              </motion.div>
            )}

            {status === "confirmed" && reservation && (
              <motion.div
                key="confirmed"
                className={styles.confirmation}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <p className={styles.confirmationEyebrow}>DEMANDE TERMINÉE</p>

                <h3>Merci Pour Votre Intérêt.</h3>

                <p className={styles.confirmationText}>
                  Voici Le Récapitulatif De Votre Réservation.
                </p>

                <dl className={styles.summary}>
                  <div>
                    <dt>Maison</dt>
                    <dd>{reservation.house}</dd>
                  </div>

                  <div>
                    <dt>Personnes</dt>
                    <dd>{reservation.guests}</dd>
                  </div>

                  <div>
                    <dt>Date</dt>
                    <dd>{formatDate(reservation.date)}</dd>
                  </div>

                  <div>
                    <dt>Horaire</dt>
                    <dd>{reservation.time}</dd>
                  </div>

                  <div>
                    <dt>Emplacement</dt>
                    <dd>{reservation.seating}</dd>
                  </div>

                  <div>
                    <dt>Nom</dt>
                    <dd>{reservation.name}</dd>
                  </div>

                  <div>
                    <dt>E-mail</dt>
                    <dd>{reservation.email}</dd>
                  </div>
                </dl>

                <p className={styles.demoNotice}>
                  Démonstration : Aucune Réservation Réelle N'a Été Créée.
                </p>

                <button
                  className={styles.finishButton}
                  type="button"
                  onClick={onClose}
                >
                  Fermer
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>

      <div
        ref={scrollbarTrackRef}
        className={styles.scrollbarTrack}
        aria-hidden="true"
      >
        <div
          ref={scrollbarThumbRef}
          className={styles.scrollbarThumb}
          onPointerDown={handleThumbPointerDown}
          onPointerMove={handleThumbPointerMove}
          onPointerUp={handleThumbPointerUp}
          onPointerCancel={handleThumbPointerUp}
        />
      </div>
    </motion.div>
  );
}
