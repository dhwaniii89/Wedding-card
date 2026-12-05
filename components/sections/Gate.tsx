"use client";

import { releasePetals } from "@/lib/petals";
import { PetalShower } from "./PetalShower";
import { RibbonDoors } from "./RibbonDoors";

/** Ribbon gate + the petal shower it releases at the moment it opens. */
export function Gate() {
  return (
    <>
      <RibbonDoors
        onOpen={() => {
          document.documentElement.classList.add("intro-play"); // starts the first-screen sequence
          releasePetals();
        }}
      />
      <PetalShower />
    </>
  );
}
