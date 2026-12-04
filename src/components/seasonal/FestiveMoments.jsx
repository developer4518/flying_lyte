import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { Pause, Play, Snowflake } from "lucide-react";
import { galleryMedia } from "../../data/galleryMedia";
import { fetchGallery } from "../../services/gallery";
import "./FestiveMoments.css";

// These are the same featured photographs already used on Travel Moments.
const featuredPhotos = galleryMedia.filter(item => item.type === "photo");

function MomentRow({ photos, direction }) {
  // Keep each repeated group wider than the viewport, even for small albums.
  const sequence = Array.from({ length: Math.max(8, photos.length) }, (_, index) => photos[index % photos.length]);
  return <div className="fl-festive-moments__row" data-direction={direction}>
    <div className="fl-festive-moments__track">
      {[0, 1].map(copy => <div key={copy} className="fl-festive-moments__group" aria-hidden={copy === 1 ? true : undefined}>
        {sequence.map((photo, index) => <figure key={`${photo.id}-${index}`} className="fl-festive-moments__photo">
          <img src={photo.src} alt={copy === 0 && index < photos.length ? photo.alt : ""} loading="lazy" decoding="async" />
        </figure>)}
      </div>)}
    </div>
  </div>;
}

export default function FestiveMoments() {
  const [paused, setPaused] = useState(false);
  const { data: album = [] } = useQuery({ queryKey: ["gallery"], queryFn: fetchGallery });
  const albumPhotos = album.filter(item => item.type === "photo");
  // The gallery's existing featured photos remain available while its album loads.
  const photos = albumPhotos.length ? albumPhotos : featuredPhotos;
  const top = photos.filter((_, index) => index % 2 === 0);
  const bottom = photos.filter((_, index) => index % 2 === 1);

  return <section className="fl-festive-moments" aria-labelledby="festive-moments-heading">
    <header className="fl-festive-moments__heading">
      <Snowflake className="fl-festive-moments__flake fl-festive-moments__flake--left" size={35} aria-hidden="true" />
      <p className="fl-festive__eyebrow">THE FLYINGLYTE TRAVEL ALBUM</p>
      <h2 id="festive-moments-heading">A Season Worth Remembering</h2>
      <p>Shared journeys. Familiar smiles. Memories to keep.</p>
      <button className="fl-festive-moments__pause" type="button" aria-label={paused ? "Play travel photos" : "Pause travel photos"} aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}{paused ? "Play photos" : "Pause photos"}
      </button>
      <Snowflake className="fl-festive-moments__flake fl-festive-moments__flake--right" size={28} aria-hidden="true" />
    </header>
    <div className="fl-festive-moments__stage" data-paused={paused}>
      <MomentRow photos={top} direction="left" />
      <MomentRow photos={bottom.length ? bottom : top} direction="right" />
      <Link className="fl-festive-moments__link" to="/gallery" aria-label="Travel Moments">
        <img src="/images/flyinglyte-emblem.webp" width="52" height="52" alt="" />
        <span className="fl-festive-moments__brand" aria-hidden="true">FlyingLyte<small>Our journeys, in pictures</small></span>
        <span className="fl-festive-moments__cta">Travel Moments</span>
      </Link>
    </div>
  </section>;
}
