"use client";
import Gallery, { Shot } from "./Gallery";
import Rotator from "./Rotator";

const covers = ["dom", "justin", "anthony", "nyjah", "logan", "jayden", "matej"].map((n) => `/images/cl-cover-${n}.webp`);

const shots: Shot[] = [
  { src: "/images/cl-popup.jpg", alt: "In-app pop-up: Ricky Glaser challenge", caption: "In-app pop-up noti", className: "g-popup" },
  { src: "/images/cl-challenge.jpg", alt: "In-app challenge cover", caption: "In-app challenge covers", className: "g-challenge" },
  { src: "/images/cl-email.jpg", alt: "Welcome email chain header", caption: "Email Welcoming chain", className: "g-email" },
  { src: "/images/cl-yellow.jpg", alt: "CityLegends 2025 graphic", className: "g-yellow" },
  { src: "/images/cl-hebell.jpg", alt: "Hebell giveaway graphic", className: "g-hebell" },
  { src: "/images/cl-halloween.jpg", alt: "Halloween challenge poster", className: "g-halloween" },
  { src: "/images/cl-christmas.jpg", alt: "Christmas challenge poster", className: "g-christmas" },
  { src: "/images/cl-360.jpg", alt: "Aaron Cobo 360 lbs event graphic", className: "g-360" },
  { src: "/images/cl-collage.jpg", alt: "Athlete card collage", className: "g-collage" },
];

export default function ClGallery() {
  return (
    <Gallery
      shots={shots}
      layout={(items) => (
        <div className="cl-gallery">
          <Rotator images={covers} alt="Best of video covers for CityLegends athletes" caption="Video covers" className="g-video" />
          {items.slice(0, 5)}
          <p className="g-other serif">Other<br />Graphic<br />Designs</p>
          {items.slice(5)}
        </div>
      )}
    />
  );
}
