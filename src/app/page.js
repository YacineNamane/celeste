import Hero from "@/features/home/components/hero/Hero";
import DailyDish from "@/features/home/components/dailydish/DailyDish";
import LatestCreations from "@/features/home/components/Latestcreations/LatestCreations";
import getLatestPost from "@/lib/instagram/getLatestPost";
import OurHouses from "@/features/home/components/ourhouses/OurHouses";
import ReservationExperience from "@/features/home/components/reservationexperience/ReservationExperience";
import Team from "@/features/home/components/team/Team";
import Newsletter from "@/features/home/components/newsletter/Newsletter";
import { sanityClient } from "@/sanity/client";
import { DISHES_QUERY } from "@/sanity/queries/dishes";

export default async function Home() {
  const [post, dishes] = await Promise.all([
    getLatestPost(),
    sanityClient.fetch(DISHES_QUERY),
  ]);

  const latestDishes = dishes.slice(0, 3);

  return (
    <main>
      <Hero />
      <DailyDish post={post} />
      <LatestCreations dishes={latestDishes} />
      <OurHouses />
      <ReservationExperience />
      <Team ze />
      <Newsletter />
    </main>
  );
}
