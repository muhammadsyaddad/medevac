"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Globe, { type GlobeMethods } from "react-globe.gl";
import { Color, MeshPhongMaterial } from "three";
import { locations } from "@/content/home";

type Feature = { type: "Feature"; properties: object; geometry: object };
type City = (typeof locations)[number];

const BRAND = "#e5392b";
const CYAN = "#38bdf8";
const cities: City[] = [...locations];

export default function GlobeCanvas() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const globeRef = useRef<GlobeMethods | undefined>(undefined);
  const [size, setSize] = useState(0);
  const [countries, setCountries] = useState<Feature[]>([]);
  const [reducedMotion, setReducedMotion] = useState(false);

  const globeMaterial = useMemo(
    () =>
      new MeshPhongMaterial({
        color: new Color("#0b1f3a"),
        emissive: new Color("#0a2a55"),
        emissiveIntensity: 0.35,
        shininess: 8,
      }),
    [],
  );

  const hub = locations.find((l) => l.hub) ?? locations[0];
  const arcs = useMemo(
    () => locations.filter((l) => l !== hub).map((to) => ({ from: hub, to })),
    [hub],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetch("/data/countries-110m.geojson", { signal: controller.signal })
      .then((res) => res.json())
      .then((data: { features: Feature[] }) => setCountries(data.features))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;
    const resize = new ResizeObserver(([entry]) => setSize(Math.round(entry.contentRect.width)));
    resize.observe(el);
    const visibility = new IntersectionObserver(([entry]) => {
      const globe = globeRef.current;
      if (!globe) return;
      if (entry.isIntersecting) globe.resumeAnimation();
      else globe.pauseAnimation();
    });
    visibility.observe(el);
    return () => {
      resize.disconnect();
      visibility.disconnect();
    };
  }, []);

  useEffect(() => {
    const globe = globeRef.current;
    if (!globe || !size) return;
    globe.pointOfView({ lat: -24, lng: 116, altitude: 1.75 }, 0);
    const controls = globe.controls();
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.autoRotate = !reducedMotion;
    controls.autoRotateSpeed = 0.35;
  }, [size, reducedMotion]);

  return (
    <div ref={wrapperRef} className="absolute inset-x-0 top-0 aspect-square cursor-grab active:cursor-grabbing">
      {size > 0 && (
        <Globe
          ref={globeRef}
          width={size}
          height={size}
          backgroundColor="rgba(0,0,0,0)"
          globeMaterial={globeMaterial}
          showAtmosphere
          atmosphereColor={CYAN}
          atmosphereAltitude={0.2}
          hexPolygonsData={countries}
          hexPolygonResolution={3}
          hexPolygonMargin={0.6}
          hexPolygonUseDots
          hexPolygonColor={() => "rgba(255,255,255,0.55)"}
          arcsData={arcs}
          arcStartLat={(d: object) => (d as { from: City }).from.lat}
          arcStartLng={(d: object) => (d as { from: City }).from.lng}
          arcEndLat={(d: object) => (d as { to: City }).to.lat}
          arcEndLng={(d: object) => (d as { to: City }).to.lng}
          arcColor={() => [BRAND, CYAN]}
          arcStroke={0.6}
          arcAltitudeAutoScale={0.4}
          arcDashLength={0.4}
          arcDashGap={reducedMotion ? 0 : 1.6}
          arcDashAnimateTime={reducedMotion ? 0 : 2600}
          pointsData={cities}
          pointLat="lat"
          pointLng="lng"
          pointColor={() => BRAND}
          pointAltitude={0.01}
          pointRadius={0.45}
          ringsData={reducedMotion ? [] : cities}
          ringLat="lat"
          ringLng="lng"
          ringColor={() => (t: number) => `rgba(229,57,43,${1 - t})`}
          ringMaxRadius={3}
          ringPropagationSpeed={2}
          ringRepeatPeriod={1400}
          htmlElementsData={cities}
          htmlLat="lat"
          htmlLng="lng"
          htmlAltitude={0.02}
          htmlElement={(d: object) => {
            const el = document.createElement("span");
            const city = d as City;
            el.textContent = city.name;
            // Singapura berdekatan dengan Kuala Lumpur: taruh labelnya di bawah titik.
            const below = city.name === "Singapura";
            el.className = `pointer-events-none ${below ? "translate-y-4" : "-translate-y-4"} rounded-sm bg-black/50 px-1.5 text-[10px] font-medium whitespace-nowrap text-white md:text-xs`;
            return el;
          }}
        />
      )}
    </div>
  );
}
