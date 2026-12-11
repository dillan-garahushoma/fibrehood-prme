import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Polygon, Marker, Tooltip, GeoJSON, useMap, ZoomControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { statusMeta } from "@/data/coverageStatus";
import { loadCoverageGeoJSONLayers } from "@/data/coverageGeoJSONLoader";

const ZIM_CENTER = [-18.6, 29.6];

// NOTE — tile source: the previous Carto Voyager URL (basemaps.cartocdn.com)
// now requires an API key; Carto deprecated anonymous access to it. This uses
// Esri's keyless "World Light Gray Base" layer as an interim default so the
// map isn't broken in the meantime — it's free for reasonable traffic without
// signup, but check Esri's terms before high-volume production use, or swap
// back to Carto/Stadia/MapTiler with a real key when you have one. The
// `.fh-coverage-map` filter below desaturates whichever tile source is used,
// so this stays a quiet backdrop rather than competing with signal/loop.
const TILE_URL = "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}";
const TILE_ATTRIBUTION = "Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ";

// Custom HTML markers (avoid Leaflet's broken default icon asset paths).
const locationIcon = L.divIcon({
  className: "",
  html: `<div style="position:relative;width:22px;height:22px;">
    <span style="position:absolute;inset:0;border-radius:9999px;background:rgba(255,204,0,0.35);animation:fhPulse 1.8s ease-out infinite;"></span>
    <span style="position:absolute;left:7px;top:7px;width:8px;height:8px;border-radius:9999px;background:#FFCC00;box-shadow:0 0 0 3px #072248,0 0 10px rgba(255,204,0,0.8);"></span>
  </div>`,
  iconSize: [22, 22],
  iconAnchor: [11, 11]
});

function MapController({ flyTarget, onReady }) {
  const map = useMap();
  useEffect(() => {
    onReady?.(map);
  }, [map, onReady]);

  useEffect(() => {
    if (!flyTarget?.nonce) return;
    map.flyTo([flyTarget.lat, flyTarget.lng], flyTarget.zoom ?? 14, { duration: 1.3, easeLinearity: 0.25 });

  }, [flyTarget?.nonce]);

  return null;
}

export function CoverageMap({
  areas,
  activeAreaId,
  flyTarget,
  marker,
  onReady,
  onAreaHover,
  onAreaLeave,
  onAreaClick,
  className,
  children,
  center = ZIM_CENTER,
  zoom = 6,
  interactive = true,
  ariaLabel,
  layerVisibility,
  onLayerVisibilityChange,
  showLayerControls = true
}) {
  const [layers, setLayers] = useState([]);
  const [internalVisibility, setInternalVisibility] = useState({ rollout: true, network: true });
  const visibleLayers = layerVisibility || internalVisibility;

  const toggleLayer = (id) => {
    const next = { ...visibleLayers, [id]: !visibleLayers[id] };
    if (onLayerVisibilityChange) onLayerVisibilityChange(next);
    else setInternalVisibility(next);
  };

  useEffect(() => {
    let current = true;
    loadCoverageGeoJSONLayers()
      .then((loaded) => {
        if (!current) return;
        setLayers(loaded);
        setInternalVisibility({ rollout: true, network: true });
      })
      .catch(() => {
        if (current) setLayers([]);
      });
    return () => { current = false; };
  }, []);

  return (
    <div
      className={`fh-coverage-map isolate ${className || "relative h-full w-full overflow-hidden"}`}
      role={ariaLabel ? "region" : undefined}
      aria-label={ariaLabel}
    >
      {/* Scoped so it only ever touches this map's own tiles, never a future
          second map elsewhere in the app. */}
      <style>{`
        .fh-coverage-map .leaflet-tile-pane {
          filter: grayscale(38%) brightness(1.08) contrast(0.95) saturate(0.7);
        }
      `}</style>
      <MapContainer
        center={center}
        zoom={zoom}
        zoomControl={false}
        scrollWheelZoom={interactive}
        dragging={interactive}
        doubleClickZoom={interactive}
        touchZoom={interactive}
        keyboard={interactive}
        className="absolute inset-0"
        style={{ height: "100%", width: "100%", background: "#ECEFF4" }}
      >
        <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} maxZoom={16} />
        {interactive && <ZoomControl position="topright" />}
        <MapController flyTarget={flyTarget} onReady={onReady} />

        {visibleLayers.rollout && areas.map((a) => {
          const active = activeAreaId === a.id;
          const meta = statusMeta(a.status);
          return (
            <Polygon
              key={a.id}
              positions={a.polygon}
              interactive={interactive}
              pathOptions={{
                color: active ? "#072248" : meta.mapColor,
                weight: active ? 3 : 1.5,
                fillColor: meta.mapColor,
                fillOpacity: active ? 0.42 : 0.2
              }}
              eventHandlers={{
                mouseover: () => onAreaHover?.(a.id),
                mouseout: () => onAreaLeave?.(a.id),
                click: () => onAreaClick?.(a)
              }}
            >
              <Tooltip sticky direction="top">
                <div className="font-semibold text-signal">{a.name}</div>
                <div className="text-xs text-ink-soft">Indicative area · {meta.label}</div>
              </Tooltip>
            </Polygon>
          );
        })}

        {layers.filter((layer) => visibleLayers[layer.kind]).map((layer) => (
          <GeoJSON
            key={layer.id}
            data={layer.data}
            style={(feature) => ({
              color: layer.kind === "network" ? "#072248" : "#FFCC00",
              weight: layer.kind === "network" ? 4 : 2,
              opacity: 0.9,
              fillColor: layer.kind === "network" ? "#072248" : "#FFCC00",
              fillOpacity: 0.18,
            })}
            onEachFeature={(feature, layerFeature) => {
              const name = feature.properties?.name;
              if (name) layerFeature.bindTooltip(name, { sticky: true });
            }}
          />
        ))}

        {marker && <Marker position={[marker.lat, marker.lng]} icon={locationIcon} />}
      </MapContainer>

      {showLayerControls && <fieldset className="absolute left-3 top-3 z-[1000] rounded-2xl border border-paper/80 bg-paper/95 p-2 shadow-[0_12px_30px_-16px_rgba(7,34,72,0.45)] sm:left-5 sm:top-5 sm:p-2.5">
        <legend className="sr-only">Coverage map layers</legend>
        <div className="flex flex-wrap gap-2">
          {[
            { id: "rollout", label: "FTTH rollout areas", color: "bg-loop" },
            { id: "network", label: "Network coverage", color: "bg-signal" },
          ].map((layer) => (
            <button
              key={layer.id}
              type="button"
              aria-pressed={Boolean(visibleLayers[layer.id])}
              onClick={() => toggleLayer(layer.id)}
              className={`inline-flex min-h-10 items-center gap-2 rounded-full border px-3 text-xs font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal sm:px-4 sm:text-sm ${visibleLayers[layer.id] ? "border-line bg-paper text-signal" : "border-transparent bg-fog text-ink-soft"}`}
            >
              <span aria-hidden="true" className={`h-3.5 w-3.5 rounded ${layer.color} ${visibleLayers[layer.id] ? "opacity-100" : "opacity-30"}`} />
              {layer.label}
            </button>
          ))}
        </div>
      </fieldset>}

      {children}
    </div>
  );
}

export default CoverageMap;
