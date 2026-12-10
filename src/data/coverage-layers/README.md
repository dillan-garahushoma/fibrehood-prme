# Coverage map layers

Place verified GeoJSON files (`.geojson` or `.json`) in this folder. Files with
`network` in the name are shown in Fibrehood navy; other verified layers are
shown in signal yellow. The loader is `src/data/coverageGeoJSONLoader.js`.

No GIS files are currently present, so the map keeps both layer controls visible
without drawing demo coverage. KMZ / AFINET import and 150 m route buffers are
held for a later phase.
