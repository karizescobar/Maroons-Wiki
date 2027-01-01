import React, { useState } from "react";
import "../css/wiki.css";
import { wikiJssStyles } from "../jss/themeStyles.jss.js";
import {
  tableOfContents,
  infoboxFacts,
  regionalWars,
  gallerySets,
} from "../js/articleData.js";
import { formatDateStamp } from "../js/wikiHelpers.js";
import { Sidebar } from "./Sidebar";
import { Infobox } from "./Infobox";
import { FigureCard } from "./FigureCard";

interface LightboxState {
  src: string;
  caption: string;
}

export const App: React.FC = () => {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const openLightbox = (src: string, caption: string) => {
    setLightbox({ src, caption });
  };

  return (
    <div className="wiki-shell">
      <header className="wiki-header">
        <div className="wiki-brand">
          Maroonpedia
          <span>The Free Historical Archive</span>
        </div>
        <nav className="wiki-tabs" aria-label="Article views">
          <a href="#article" className="active">
            Article
          </a>
          <a href="#regional-conflicts">Regional Wars</a>
          <a href="#modern-legacy">Modern Context</a>
        </nav>
      </header>

      <Sidebar items={tableOfContents} />

      <main id="article" className="wiki-article">
        <h1 className="wiki-title">
          Maroons History
          <span style={wikiJssStyles.articleBadge}>Historical Overview</span>
        </h1>
        <p className="wiki-subtitle">{formatDateStamp()}</p>

        <Infobox
          title="Maroons of the Caribbean & Americas"
          imageSrc="/images/Maroon-Wars.jpg"
          imageCaption="Summary of major Maroon and allied conflicts across the Caribbean, Florida, and Suriname."
          facts={infoboxFacts}
          onImageClick={openLightbox}
        />

        <p>
          <strong>Maroons</strong> are descendants of Africans and allied
          Indigenous peoples in the Americas who resisted enslavement and
          established autonomous communities in the mountainous, forested, and
          coastal interiors of the Caribbean, South America, and North America.
          Across territories including Jamaica, Dominica, Saint Vincent,
          Grenada, Suriname, and Florida, Maroon societies negotiated treaties,
          fought prolonged wars against colonial powers, and shaped enduring
          traditions of sovereignty and anti-colonial resistance.
        </p>

        <section id="etymology">
          <h2>1. Etymology and Seminole Connection</h2>
          <div style={wikiJssStyles.etymologyNote}>
            The English word <strong>maroon</strong> derives from the Spanish{" "}
            <em>cimarrón</em> (“wild, untamed, unruly, fugitive”), which also
            gave rise to the Creek (Muskogean) term <em>simano:li</em> and the
            modern name <strong>Seminole</strong>.
          </div>
          <p>
            Historical lexicography traces <em>cimarrón</em> back to Old Spanish{" "}
            <em>cimarra</em> (“thicket”) and <em>cima</em> (“summit, top”),
            evoking people living freely in mountainous terrain beyond colonial
            plantations. In Florida, allied Indigenous peoples and Black
            Seminoles (Maroons) fought the Seminole Wars against U.S. troops in
            1817–1818 and 1835–1842 before forced removal to Indian Territory
            (Oklahoma).
          </p>
          <div className="wiki-gallery">
            {gallerySets.etymology.map((item) => (
              <FigureCard
                key={item.src}
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                onSelect={openLightbox}
              />
            ))}
          </div>
        </section>

        <section id="indigenous-geography">
          <h2>2. Indigenous Caribbean Geography</h2>
          <p>
            Long before European colonization and the establishment of Maroon
            settlements, the Caribbean basin carried a dense network of
            Indigenous toponyms. Maps preserving these names record{" "}
            <strong>Xamayca</strong> (Jamaica), <strong>Haiti/Quisqueya</strong>{" "}
            (Hispaniola), <strong>Boriken</strong> (Puerto Rico),{" "}
            <strong>Cuba</strong>, <strong>Bimini</strong>,{" "}
            <strong>Ayay</strong>, and dozens of islands throughout the Lesser
            Antilles that later served as routes of escape, alliance, and
            maritime resistance.
          </p>
          <div className="wiki-gallery">
            {gallerySets.maps.map((item) => (
              <FigureCard
                key={item.src}
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                onSelect={openLightbox}
              />
            ))}
          </div>
        </section>

        <section id="jamaican-maroon-wars">
          <h2>3. First &amp; Second Maroon Wars (Jamaica)</h2>
          <p>
            In Jamaica, Maroon communities defended their independence in the{" "}
            <strong>First Maroon War (1728–1740)</strong> and{" "}
            <strong>Second Maroon War (1795–1796)</strong>. Utilizing intimate
            knowledge of rugged terrain and coordinated guerrilla tactics,
            Maroon fighters resisted British military expeditions and forced the
            colonial government to negotiate formal peace treaties recognizing
            Maroon lands and local autonomy.
          </p>
          <div className="wiki-gallery">
            {gallerySets.jamaica.map((item) => (
              <FigureCard
                key={item.src}
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                onSelect={openLightbox}
              />
            ))}
          </div>
        </section>

        <section id="dominica-balla">
          <h2>4. Dominica: Balla Rebellion</h2>
          <p>
            In Dominica, the <strong>Balla Rebellion</strong>—also known as the
            First Maroon War of Dominica—emerged in response to British colonial
            efforts to suppress the island’s Maroon movement. Maroons carried
            out coordinated attacks on plantations and colonial strongholds,
            establishing an enduring symbol of bravery and resilience across
            Dominica’s history.
          </p>
          <div className="wiki-gallery">
            {gallerySets.dominicaAndRegional.map((item) => (
              <FigureCard
                key={item.src}
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                onSelect={openLightbox}
              />
            ))}
          </div>
        </section>

        <section id="regional-conflicts">
          <h2>5. Regional Maroon Wars Across the Americas</h2>
          <table className="wiki-table">
            <thead>
              <tr>
                <th>Territory / Nation</th>
                <th>Conflict &amp; Dates</th>
                <th>Historical Significance</th>
              </tr>
            </thead>
            <tbody>
              {regionalWars.map((row) => (
                <tr key={row.region}>
                  <td>
                    <strong>{row.region}</strong>
                  </td>
                  <td>{row.conflict}</td>
                  <td>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section id="modern-legacy">
          <h2>6. Modern Sovereignty &amp; Economic Context</h2>
          <p>
            Contemporary debates over Caribbean self-determination continue to
            echo the historical struggle for autonomy. While regional economies
            navigate outside corporate ownership and global tourism corridors,
            institutions such as the Eastern Caribbean Central Bank (ECCB) have
            taken symbolic steps toward decolonization—including redesigning EC
            banknotes to replace Queen Elizabeth II with regional figures and
            heritage icons.
          </p>
          <div className="wiki-gallery">
            {gallerySets.modernContext.map((item) => (
              <FigureCard
                key={item.src}
                src={item.src}
                alt={item.alt}
                caption={item.caption}
                onSelect={openLightbox}
              />
            ))}
          </div>
        </section>

        <section id="references">
          <h2>7. References</h2>
          <ol className="wiki-references">
            <li>
              Etymology entries for <em>Seminole</em> and <em>maroon</em>{" "}
              (tracing Spanish <em>cimarrón</em> and Creek <em>simano:li</em>).
            </li>
            <li>
              Carto-GIS ANU reference map: <em>Indigenous names of the Caribbean</em>.
            </li>
            <li>
              Historical overview of the Balla Rebellion, Dominica Maroons
              (dominicanewsonline.com reference plaque).
            </li>
            <li>
              Regional Maroon Wars timeline: Jamaica, Grenada, Florida, Suriname,
              Saint Vincent, and Dominica.
            </li>
            <li>
              Eastern Caribbean Central Bank (ECCB) banknote redesign and
              Caribbean cruise industry demographic relief map.
            </li>
          </ol>
        </section>
      </main>

      {lightbox && (
        <div
          className="wiki-lightbox"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="wiki-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img src={lightbox.src} alt={lightbox.caption} />
            <p>{lightbox.caption}</p>
            <button
              style={wikiJssStyles.closeButton}
              onClick={() => setLightbox(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
