"use client";

import { motion } from "motion/react";
import Image from "next/image";
import "./DishCard.css";

export default function DishCard({ dish, priority = false }) {
  return (
    <motion.article
      className="dish-card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div className="dish-card-image">
        {dish.image?.asset?.url ? (
          <Image
            src={dish.image.asset.url}
            alt={dish.image.alt || dish.name}
            fill
            priority={priority}
            sizes="(max-width: 600px) 50vw, (max-width: 1024px) 50vw, 25vw"
          />
        ) : (
          <div className="dish-card-placeholder">Photo à venir</div>
        )}
      </div>

      <div className="dish-card-content">
        <div className="dish-card-heading">
          <h3>{dish.name}</h3>
          <span>CELESTE</span>
        </div>
      </div>
    </motion.article>
  );
}
