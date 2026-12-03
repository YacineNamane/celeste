export const navigationItems = [
  {
    id: "home",
    label: "Home",
    href: "/",
    panelColor: "var(--color-home)",
    overlayColor: "var(--color-home-overlay)",
    subItems: [
      { label: "Accueil", href: "/" },
      { label: "Contact", href: "/contact" },
      { label: "Réservation", href: "/reservation" },
    ],
  },
  {
    id: "menu",
    label: "Menu",
    href: "/menu",
    panelColor: "var(--color-menu)",
    overlayColor: "var(--color-menu-overlay)",
    subItems: [
      { label: "Découvrir la carte", href: "/menu" },
      { label: "Accueil", href: "/" },
      { label: "Réservation", href: "/reservation" },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    href: "/contact",
    panelColor: "var(--color-contact)",
    overlayColor: "var(--color-contact-overlay)",
    subItems: [
      { label: "Nous contacter", href: "/contact" },
      { label: "Accueil", href: "/" },
    ],
  },
  {
    id: "reservation",
    label: "Reservation",
    href: "/reservation",
    panelColor: "var(--color-reservation)",
    overlayColor: "var(--color-reservation-overlay)",
    subItems: [
      { label: "Réserver une table", href: "/reservation" },
      { label: "Nous contacter", href: "/contact" },
    ],
  },
  {
    id: "search",
    label: "Recherche",
    href: "#search",
    panelColor: "var(--color-reservation)",
    overlayColor: "var(--color-reservation-overlay)",
    subItems: [],
  },
];
