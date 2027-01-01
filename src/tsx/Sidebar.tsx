import React from "react";
import { scrollToSection } from "../js/wikiHelpers";

interface TocItem {
  id: string;
  label: string;
}

interface SidebarProps {
  items: TocItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({ items }) => {
  return (
    <aside className="wiki-sidebar" aria-label="Contents">
      <h3>Contents</h3>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.id);
              }}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </aside>
  );
};
