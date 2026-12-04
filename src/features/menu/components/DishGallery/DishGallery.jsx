"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import DishCard from "../DishCard/DishCard";
import "./DishGallery.css";

const categories = [
  { value: "all", label: "Tout" },
  { value: "entree", label: "Entrées" },
  { value: "plat", label: "Plats" },
  { value: "dessert", label: "Desserts" },
];

export default function DishGallery({ dishes = [] }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [priceLimit, setPriceLimit] = useState(null);
  const [direction, setDirection] = useState(1);
  const [isPriceOpen, setIsPriceOpen] = useState(false);

  const maxPrice = useMemo(() => {
    const prices = dishes
      .map((dish) => dish.price)
      .filter((price) => typeof price === "number" && Number.isFinite(price));

    return Math.max(1, Math.ceil(Math.max(0, ...prices)));
  }, [dishes]);

  const currentPrice = Math.min(priceLimit ?? maxPrice, maxPrice);

  const formattedPrice = currentPrice.toLocaleString("fr-FR", {
    maximumFractionDigits: 2,
  });

  const filteredDishes = useMemo(() => {
    return dishes.filter((dish) => {
      const matchesCategory =
        activeCategory === "all" || dish.category === activeCategory;

      const matchesPrice = dish.price == null || dish.price <= currentPrice;

      return matchesCategory && matchesPrice;
    });
  }, [dishes, activeCategory, currentPrice]);

  function handlePriceChange(event) {
    const nextPrice = Number(event.target.value);

    setDirection(nextPrice >= currentPrice ? 1 : -1);
    setPriceLimit(nextPrice);
  }

  if (!dishes.length) {
    return (
      <p className="dish-gallery-empty">Notre carte sera bientôt disponible.</p>
    );
  }

  return (
    <div className="dish-gallery">
      <div className="dish-filters">
        <nav
          className="dish-filter-categories"
          aria-label="Filtrer les plats par catégorie"
        >
          {categories.map((category) => (
            <button
              key={category.value}
              type="button"
              className={`dish-filter-button ${
                activeCategory === category.value ? "is-active" : ""
              }`}
              onClick={() => setActiveCategory(category.value)}
              aria-pressed={activeCategory === category.value}
            >
              <span>{category.label}</span>
            </button>
          ))}
        </nav>

        <div className={`dish-price-filter ${isPriceOpen ? "is-open" : ""}`}>
          <button
            type="button"
            className="dish-price-toggle"
            onClick={() => setIsPriceOpen((open) => !open)}
            aria-expanded={isPriceOpen}
            aria-controls="dish-price-panel"
          >
            <span>Prix</span>
            <span className="dish-price-toggle-value">
              {priceLimit !== null ? `${formattedPrice} €` : "Tous les prix"}
            </span>
            <motion.span
              className="dish-price-toggle-icon"
              animate={{ rotate: isPriceOpen ? 45 : 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              aria-hidden="true"
            >
              +
            </motion.span>
          </button>

          <AnimatePresence initial={false}>
            {isPriceOpen && (
              <motion.div
                id="dish-price-panel"
                className="dish-price-panel"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{
                  duration: 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="dish-price-panel-inner">
                  <div className="dish-price-heading">
                    <label htmlFor="dish-price-range">Prix maximum</label>

                    <span className="dish-price-value">
                      <span className="dish-price-number">
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span
                            key={formattedPrice}
                            initial={{
                              y: direction > 0 ? 8 : -8,
                              opacity: 0,
                            }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{
                              y: direction > 0 ? -8 : 8,
                              opacity: 0,
                            }}
                            transition={{
                              duration: 0.18,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                          >
                            {formattedPrice}
                          </motion.span>
                        </AnimatePresence>
                      </span>{" "}
                      €
                    </span>
                  </div>

                  <input
                    id="dish-price-range"
                    type="range"
                    min="0"
                    max={maxPrice}
                    step="0.1"
                    value={currentPrice}
                    onChange={handlePriceChange}
                    aria-label="Prix maximum des plats"
                  />

                  <div className="dish-price-labels">
                    <span>0 €</span>
                    <span>{maxPrice} €</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="dish-gallery-results" aria-live="polite">
        <span>
          {filteredDishes.length} {filteredDishes.length > 1 ? "plats" : "plat"}
        </span>
        <span className="dish-gallery-results-line" />
      </div>

      {filteredDishes.length > 0 ? (
        <div className="dish-gallery-grid">
          {filteredDishes.map((dish) => (
            <DishCard key={dish._id} dish={dish} />
          ))}
        </div>
      ) : (
        <div className="dish-gallery-empty">
          <p>Aucun plat ne correspond à ces critères.</p>
          <button
            type="button"
            onClick={() => {
              setActiveCategory("all");
              setPriceLimit(null);
            }}
          >
            Réinitialiser les filtres
          </button>
        </div>
      )}
    </div>
  );
}
