import React from "react";

interface FigureCardProps {
  src: string;
  alt: string;
  caption: string;
  onSelect: (src: string, caption: string) => void;
}

export const FigureCard: React.FC<FigureCardProps> = ({
  src,
  alt,
  caption,
  onSelect,
}) => {
  return (
    <figure className="wiki-figure">
      <img src={src} alt={alt} onClick={() => onSelect(src, caption)} />
      <figcaption>{caption}</figcaption>
    </figure>
  );
};
