import { Hero } from "@/components/sections/Hero";
import {
  Intro,
  Directions,
  ProductsShowcase,
  EngineeringShowcase,
  Philosophy,
  SelectedWork,
  ContactCTA,
  Interlude,
} from "@/components/sections/HomeSections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Directions />
      <Interlude />
      <ProductsShowcase />
      <EngineeringShowcase />
      <Philosophy />
      <SelectedWork />
      <ContactCTA />
    </>
  );
}
