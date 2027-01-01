import React from "react";
import "../css/infobox.css";

interface Fact {
  label: string;
  value: string;
}

interface InfoboxProps {
  title: string;
  imageSrc: string;
  imageCaption: string;
  facts: Fact[];
  onImageClick: (src: string, caption: string) => void;
}

export const Infobox: React.FC<InfoboxProps> = ({
  title,
  imageSrc,
  imageCaption,
  facts,
  onImageClick,
}) => {
  return (
    <aside className="infobox">
      <div className="infobox-title">{title}</div>
      <div className="infobox-image">
        <img
          src={imageSrc}
          alt={title}
          onClick={() => onImageClick(imageSrc, imageCaption)}
          style={{ cursor: "pointer" }}
        />
        <div className="infobox-caption">{imageCaption}</div>
      </div>
      <table className="infobox-table">
        <tbody>
          {facts.map((fact) => (
            <tr key={fact.label}>
              <th>{fact.label}</th>
              <td>{fact.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </aside>
  );
};
