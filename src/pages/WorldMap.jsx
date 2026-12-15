
import { useState } from "react";

import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
} from "react-simple-maps";

import world from "world-atlas/countries-110m.json";
import "./WorldMap.css";

export default function WorldMap({ countries = [], onSelect }) {
  const [zoom, setZoom] = useState(1);
  const [hoveredCountry, setHoveredCountry] = useState("");

  function hasSpace(countryName) {
    return countries.some(
      (country) =>
        country.country.toLowerCase() === countryName.toLowerCase()
    );
  }

  return (
    <div className="real-map-wrapper">

      <div className="real-map-note">
        <span>🌍</span>
        <div>
          <strong>A world full of stories</strong>
          <p>Explore the map and choose a country to discover.</p>
        </div>
      </div>

      <div className="world-map-canvas">

        <ComposableMap
          width={900}
          height={480}
          projection="geoEqualEarth"
          projectionConfig={{
            scale: 155,
          }}
          style={{
            width: "100%",
            height: "auto",
            display: "block",
          }}
        >
          <ZoomableGroup
            zoom={zoom}
            center={[0, 15]}
            minZoom={1}
            maxZoom={8}
          >
            <Geographies geography={world}>
              {({ geographies }) =>
                geographies.map((geo) => {
                  const countryName = geo.properties.name;

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}

                      onMouseEnter={() =>
                        setHoveredCountry(countryName)
                      }

                      onMouseLeave={() =>
                        setHoveredCountry("")
                      }

                      onClick={() => onSelect(countryName)}

                      fill="#DCCCE8"
                      stroke="#FFFFFF"
                      strokeWidth={1.1}

                      style={{
                        default: {
                          fill: "#DCCCE8",
                          stroke: "#FFFFFF",
                          strokeWidth: 1.1,
                          outline: "none",
                          cursor: "pointer",
                        },

                        hover: {
                          fill: "#BFA8D2",
                          stroke: "#FFFFFF",
                          strokeWidth: 1.4,
                          outline: "none",
                          cursor: "pointer",
                        },

                        pressed: {
                          fill: "#A990C0",
                          stroke: "#FFFFFF",
                          strokeWidth: 1.4,
                          outline: "none",
                        },
                      }}
                    />
                  );
                })
              }
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>

        <div className="map-zoom-controls">
          <button
            type="button"
            onClick={() =>
              setZoom((current) => Math.min(current + 0.5, 8))
            }
            aria-label="Zoom in"
          >
            +
          </button>

          <button
            type="button"
            onClick={() =>
              setZoom((current) => Math.max(current - 0.5, 1))
            }
            aria-label="Zoom out"
          >
            −
          </button>

          <button
            type="button"
            onClick={() => setZoom(1)}
            aria-label="Reset map zoom"
          >
            ↺
          </button>
        </div>

        {hoveredCountry && (
          <div className="map-country-tooltip">
            {hoveredCountry}
            {hasSpace(hoveredCountry) ? " · Explore space" : ""}
          </div>
        )}

      </div>

      <p className="real-map-credit">
        Select any country to visit or create its Beyond space.
      </p>

    </div>
  );
}
