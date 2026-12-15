import { useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./WorldMap.css";

const countryLocations = {
  "United Arab Emirates": {
    coordinates: [24.4539, 54.3773],
    flag: "🇦🇪",
  },
  India: {
    coordinates: [20.5937, 78.9629],
    flag: "🇮🇳",
  },
  Bangladesh: {
    coordinates: [23.685, 90.3563],
    flag: "🇧🇩",
  },
};

export default function WorldMap({ countries, onSelect }) {
  const mapElement = useRef(null);

  useEffect(() => {
    if (!mapElement.current) return;

    const map = L.map(mapElement.current, {
      scrollWheelZoom: false,
    }).setView([22, 15], 2);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 18,
    }).addTo(map);

    countries.forEach((country) => {
      const location = countryLocations[country.country];

      // Only countries with known coordinates get map markers.
      if (!location) return;

      const markerIcon = L.divIcon({
        className: "beyond-map-marker",
        html: `
          <span class="beyond-map-flag">${location.flag}</span>
          <span class="beyond-map-dot"></span>
        `,
        iconSize: [42, 48],
        iconAnchor: [21, 42],
      });

      const marker = L.marker(location.coordinates, {
        icon: markerIcon,
      }).addTo(map);

      marker.bindPopup(`
        <div class="beyond-map-popup">
          <strong>${country.country}</strong>
          <p>Explore this little world ♡</p>
        </div>
      `);

      marker.on("click", () => {
        onSelect(country.country);
      });
    });

    // Allow the map to calculate its size after the page layout loads.
    setTimeout(() => map.invalidateSize(), 100);

    return () => {
      map.remove();
    };
  }, [countries, onSelect]);

  return (
    <div className="real-map-wrapper">
      <div className="real-map-note">
        <span>🌍</span>
        Explore the world. Discover its stories.
      </div>

      <div
        ref={mapElement}
        className="real-world-map"
        aria-label="Interactive world map"
      />

      <p className="real-map-credit">
        Map data and tiles © OpenStreetMap contributors.
      </p>
    </div>
  );
}