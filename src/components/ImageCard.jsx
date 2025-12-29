import React from "react";

const ImageCard = ({ image }) => {
  return (
    <>
      <div className="image-card">
        <img src={image.url} alt={image.title} />
        <div className="image-content">
          <h3>{image.title}</h3>
          <p>{image.description}</p>
        </div>
      </div>
    </>
  );
};

export default ImageCard;