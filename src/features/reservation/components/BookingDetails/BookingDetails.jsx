"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronUp, CalendarDays } from "lucide-react";
import CurtainButton from "@/components/ui/CurtainButton";
import Calendar from "../Calendar/Calendar";
import styles from "./BookingDetails.module.css";

const houses = ["Paris", "Lyon", "Bordeaux", "Strasbourg", "Nice"];

const guestOptions = Array.from({ length: 8 }, (_, index) => {
  const number = index + 1;

  return {
    value: String(number),
    label: `${number} ${number > 1 ? "personnes" : "personne"}`,
  };
});

const timeSlots = [
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
];

function CustomSelect({
  id,
  label,
  value,
  options,
  onChange,
  open,
  onToggle,
  onClose,
}) {
  const reduceMotion = useReducedMotion();
  const wrapperRef = useRef(null);

  const selectedOption = options.find((option) => option.value === value);

  return (
    <div className={styles.field} ref={wrapperRef}>
      <label id={`${id}-label`}>{label}</label>

      <button
        id={id}
        type="button"
        className={`${styles.selectButton} ${open ? styles.selectButtonOpen : ""}`}
        onClick={onToggle}
        aria-labelledby={`${id}-label`}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span>{selectedOption?.label ?? value}</span>

        <motion.span
          className={styles.selectChevron}
          animate={{ rotate: open ? 180 : 0 }}
          transition={{
            duration: reduceMotion ? 0 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <ChevronUp size={17} strokeWidth={1.2} />
        </motion.span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.optionsMenu}
            role="listbox"
            aria-labelledby={`${id}-label`}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? undefined : { height: 0, opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div className={styles.optionsInner}>
              {options.map((option, index) => {
                const selected = option.value === value;

                return (
                  <motion.button
                    key={option.value}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    className={`${styles.option} ${
                      selected ? styles.optionSelected : ""
                    }`}
                    initial={reduceMotion ? false : { opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduceMotion ? undefined : { opacity: 0, y: -3 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.18,
                      delay: reduceMotion ? 0 : index * 0.025,
                    }}
                    onClick={() => {
                      onChange(option.value);
                      onClose();
                    }}
                  >
                    <span>{option.label}</span>
                    {selected && <span className={styles.optionMark} />}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BookingDetails({ onSubmit }) {
  const [house, setHouse] = useState("Paris");
  const [guests, setGuests] = useState("2");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seating, setSeating] = useState("En salle");
  const [calendarOpen, setCalendarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const formRef = useRef(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");

  const formattedDate = date
    ? new Intl.DateTimeFormat("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(`${date}T12:00:00`))
    : "Choisir une date";

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (formRef.current && !formRef.current.contains(event.target)) {
        setOpenDropdown(null);
        setCalendarOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenDropdown(null);
        setCalendarOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      house,
      guests,
      date,
      time,
      seating,
      name,
      email,
      phone,
      notes,
    });
  };

  return (
    <form ref={formRef} className={styles.form} onSubmit={handleSubmit}>
      <section className={styles.section}>
        <CustomSelect
          id="reservation-house"
          label="Maison"
          value={house}
          options={houses.map((item) => ({
            value: item,
            label: ` ${item}`,
          }))}
          onChange={setHouse}
          open={openDropdown === "house"}
          onToggle={() => {
            setCalendarOpen(false);
            setOpenDropdown((current) =>
              current === "house" ? null : "house",
            );
          }}
          onClose={() => setOpenDropdown(null)}
        />

        <CustomSelect
          id="reservation-guests"
          label="Nombre de personnes"
          value={guests}
          options={guestOptions}
          onChange={setGuests}
          open={openDropdown === "guests"}
          onToggle={() => {
            setCalendarOpen(false);
            setOpenDropdown((current) =>
              current === "guests" ? null : "guests",
            );
          }}
          onClose={() => setOpenDropdown(null)}
        />

        <div className={styles.field}>
          <label>Date</label>

          <div className={styles.calendarWrapper}>
            <button
              className={styles.dateButton}
              type="button"
              onClick={() => {
                setOpenDropdown(null);
                setCalendarOpen((current) => !current);
              }}
              aria-expanded={calendarOpen}
            >
              <span>{formattedDate}</span>
              <CalendarDays size={17} strokeWidth={1.2} aria-hidden="true" />
            </button>

            <AnimatePresence>
              {calendarOpen && (
                <Calendar
                  value={date}
                  onChange={(value) => {
                    setDate(value);
                    setCalendarOpen(false);
                  }}
                />
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className={styles.field}>
          <label>Horaire souhaité</label>

          <div className={styles.timeGrid}>
            {timeSlots.map((slot) => (
              <button
                key={slot}
                type="button"
                className={`${styles.timeButton} ${
                  time === slot ? styles.selected : ""
                }`}
                onClick={() => setTime(slot)}
                aria-pressed={time === slot}
              >
                {slot}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.field}>
          <label>Emplacement</label>

          <div className={styles.seatingOptions}>
            {["En salle", "En terrasse"].map((option) => (
              <button
                key={option}
                type="button"
                className={`${styles.seatingButton} ${
                  seating === option ? styles.selected : ""
                }`}
                onClick={() => setSeating(option)}
                aria-pressed={seating === option}
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Vos coordonnées</h3>

        <div className={styles.field}>
          <label htmlFor="reservation-name">Nom complet</label>
          <input
            id="reservation-name"
            type="text"
            autoComplete="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="reservation-email">Adresse e-mail</label>
          <input
            id="reservation-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="reservation-phone">Téléphone</label>
          <input
            id="reservation-phone"
            type="tel"
            autoComplete="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="reservation-notes">
            Demande particulière <span>(facultatif)</span>
          </label>

          <textarea
            id="reservation-notes"
            rows="3"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
        </div>
      </section>

      <p className={styles.notice}>
        Les horaires proposés sont indicatifs. Cette Démonstration Ne Crée
        Aucune Réservation Réelle.
      </p>

      <CurtainButton type="submit" disabled={!date || !time}>
        Valider ma demande
      </CurtainButton>
    </form>
  );
}
