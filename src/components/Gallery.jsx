import React from "react";
import ImageCard from "./ImageCard";
import images from "../data/images";
import "../styles/gallery.css";

const Gallery = () => {
  return (
    <>
      <section className="gallery-container">
        <h1 className="gallery-title">Image Gallery</h1>

        <div className="gallery-grid">
          {images.map((img) => (
            <ImageCard key={img.id} image={img} />
          ))}
        </div>
      </section>
    </>
  );
};

export default Gallery;