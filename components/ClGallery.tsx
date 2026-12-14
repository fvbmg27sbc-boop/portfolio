"use client";
import Gallery, { Shot } from "./Gallery";
import Rotator from "./Rotator";

const popups = ["halloween", "ryan", "ricky", "cobo", "wax", "360bs"].map((n) => `/images/cl-pop-${n}.webp`);
const banners = ["/images/cl-email.jpg", ...[1, 2, 3, 4, 5].map((n) => `/images/cl-mail-${n}.webp`), "/images/cl-banner-merch.webp"];
const challenges = ["ryan", "ilia", "pumpkin", "bobreese", "jeff", "ilia2", "jeff2"].map((n) => `/images/cl-ch-${n}.webp`);
const covers = ["dom", "justin", "anthony", "nyjah", "logan", "jayden", "matej"].map((n) => `/images/cl-cover-${n}.webp`);

const shots: Shot[] = [
  { src: "/images/cl-g-sticker.webp", alt: "CityLegends 2025 street jam sticker", className: "g-yellow" },
  { src: "/images/cl-hebell.jpg", alt: "Hebell giveaway graphic", className: "g-hebell" },
  { src: "/images/cl-g-halloween.webp", alt: "Halloween challenge prizes poster", className: "g-o3" },
  { src: "/images/cl-g-christmas.webp", alt: "Christmas challenge poster", className: "g-o3" },
  { src: "/images/cl-g-christmas-sweater.webp", alt: "Christmas challenge sweater prize poster", className: "g-o3" },
  { src: "/images/cl-g-halloween-jams.webp", alt: "Halloween jams event poster", className: "g-o3" },
  { src: "/images/cl-g-grind-trick.webp", alt: "Best grind trick challenge winners poster", className: "g-o4" },
  { src: "/images/cl-g-360.webp", alt: "Aaron Cobo 360 lbs event graphic", className: "g-o4" },
  { src: "/images/cl-g-collage.webp", alt: "Athlete merch collage", className: "g-o4" },
];

export default function ClGallery() {
  return (
    <Gallery
      shots={shots}
      layout={(items) => (
        <div className="cl-gallery">
          <Rotator images={covers} alt="Best of video covers for CityLegends athletes" caption="Video covers" className="g-video" />
          <Rotator images={popups} alt="In-app challenge pop-ups for CityLegends" caption="In-app pop-up noti" className="g-popup" ratio="1002 / 1716" fit="contain" delay={700} />
          <Rotator images={challenges} alt="In-app challenge covers for CityLegends" caption="In-app challenge covers" className="g-challenge" ratio="1 / 1" fit="contain" interval={2000} delay={350} />
          <Rotator images={banners} alt="Email and in-app banners for CityLegends" caption="Email Welcoming chain" className="g-email" ratio="2.5 / 1" fit="contain" interval={3000} delay={1400} />
          {items.slice(0, 2)}
          <p className="g-other serif">Other<br />Graphic<br />Designs</p>
          {items.slice(2)}
        </div>
      )}
    />
  );
}
