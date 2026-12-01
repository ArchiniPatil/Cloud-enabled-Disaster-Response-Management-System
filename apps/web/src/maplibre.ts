import maplibreWorkerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";

/**
 * Vite cannot discover MapLibre's dynamically constructed worker URL. Import
 * the worker as a URL so the production build emits it, then point MapLibre at
 * that emitted asset.
 */
export async function loadMapLibre() {
  const maplibre = await import("maplibre-gl");
  maplibre.setWorkerUrl(maplibreWorkerUrl);
  return maplibre;
}
