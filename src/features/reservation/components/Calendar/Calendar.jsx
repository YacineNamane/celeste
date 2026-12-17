"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./Calendar.module.css";

const weekdays = ["L", "M", "M", "J", "V", "S", "D"];

const monthFormatter = new Intl.DateTimeFormat("fr-FR", {
  month: "long",
  year: "numeric",
});

function toDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

export default function Calendar({ value, onChange }) {
  const reduceMotion = useReducedMotion();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [visibleMonth, setVisibleMonth] = useState(
    value ? new Date(`${value}T12:00:00`) : new Date(),
  );

  const [direction, setDirection] = useState(1);

  const year = visibleMonth.getFullYear();
  const month = visibleMonth.getMonth();

  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const offset = (firstDay.getDay() + 6) % 7;

  const days = [
    ...Array(offset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
  ];

  const previousMonth = () => {
    setDirection(-1);
    setVisibleMonth(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    setDirection(1);
    setVisibleMonth(new Date(year, month + 1, 1));
  };

  const previousMonthDate = new Date(year, month - 1, 1);

  const canGoBack =
    previousMonthDate.getFullYear() > today.getFullYear() ||
    (previousMonthDate.getFullYear() === today.getFullYear() &&
      previousMonthDate.getMonth() >= today.getMonth());

  return (
    <motion.div
      className={styles.calendar}
      initial={reduceMotion ? false : { opacity: 0, y: -7 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? undefined : { opacity: 0, y: -5 }}
      transition={{
        duration: reduceMotion ? 0 : 0.22,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className={styles.header}>
        <motion.button
          type="button"
          onClick={previousMonth}
          disabled={!canGoBack}
          aria-label="Mois précédent"
          whileTap={reduceMotion ? undefined : { scale: 0.88 }}
        >
          <ChevronLeft size={18} strokeWidth={1.25} />
        </motion.button>

        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={`${year}-${month}`}
            initial={reduceMotion ? false : { opacity: 0, x: direction * 8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: direction * -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.18 }}
          >
            {monthFormatter.format(visibleMonth)}
          </motion.p>
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={nextMonth}
          aria-label="Mois suivant"
          whileTap={reduceMotion ? undefined : { scale: 0.88 }}
        >
          <ChevronRight size={18} strokeWidth={1.25} />
        </motion.button>
      </div>

      <div className={styles.grid}>
        {weekdays.map((day, index) => (
          <span className={styles.weekday} key={`${day}-${index}`}>
            {day}
          </span>
        ))}

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${year}-${month}`}
            className={styles.days}
            initial={reduceMotion ? false : { opacity: 0, x: direction * 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: direction * -10 }}
            transition={{ duration: reduceMotion ? 0 : 0.2 }}
          >
            {days.map((day, index) => {
              if (!day) {
                return <span key={`empty-${index}`} />;
              }

              const currentDate = new Date(year, month, day);
              const dateKey = toDateKey(currentDate);
              const isPast = currentDate < today;
              const isSelected = dateKey === value;

              return (
                <button
                  key={dateKey}
                  type="button"
                  disabled={isPast}
                  className={isSelected ? styles.selected : ""}
                  onClick={() => onChange(dateKey)}
                  aria-pressed={isSelected}
                >
                  {day}
                </button>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
