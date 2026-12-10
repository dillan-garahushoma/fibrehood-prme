// Verified GeoJSON layers plug in here. KMZ/AFINET import and route buffers are held for a later phase.
const FILES = import.meta.glob("/src/data/coverage-layers/*.{geojson,json}", {
  eager: true,
  query: "?url",
  import: "default",
});

async function loadGeoJSON(path, url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Unable to load ${path}`);
  const data = await response.json();
  const filename = path.split("/").pop().replace(/\.(geojson|json)$/i, "");
  return {
    id: path,
    name: filename.replace(/[-_]+/g, " "),
    kind: /network/i.test(filename) ? "network" : "rollout",
    data,
  };
}

export function loadCoverageGeoJSONLayers() {
  return Promise.all(Object.entries(FILES).map(([path, url]) => loadGeoJSON(path, url)));
}
