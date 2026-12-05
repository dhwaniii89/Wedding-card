import { Gate } from "@/components/sections/Gate";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { MusicPlayer } from "@/components/ui/MusicPlayer";
import { ShubhAarambh } from "@/components/sections/ShubhAarambh";
import { Invitation } from "@/components/sections/Invitation";
import { Elders } from "@/components/sections/Elders";
import { SaveTheDate } from "@/components/sections/SaveTheDate";
import { Celebrations } from "@/components/sections/Celebrations";
import { OurStory } from "@/components/sections/OurStory";
import { Venue } from "@/components/sections/Venue";
import { SendWishes } from "@/components/sections/SendWishes";
import { SharePhotos } from "@/components/sections/SharePhotos";
import { SeeYouThere } from "@/components/sections/SeeYouThere";

/** Figma "Main Content" (430 × 6921.8): one column of ten screens, centred on wider viewports. */
export default function Home() {
  return (
    <main className="bg-paper relative mx-auto w-full max-w-[430px] shadow-[0px_0px_30px_0px_rgba(65,56,32,0.14)]">
      <ShubhAarambh />
      <SaveTheDate />
      <Invitation />
      <Elders />
      <Celebrations />
      <Venue />
      <OurStory />
      <SendWishes />
      <SharePhotos />
      <SeeYouThere />
      <Gate />
      <RevealOnScroll />
      <MusicPlayer />
    </main>
  );
}
