import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import * as THREE from "three";
import {
  projectEngagementOptions,
  projectTimelineOptions,
  serviceEnquiryConfig,
  services,
  serviceTierOptions,
} from "./servicesData.js";
import "./servicesGallery.css";

const R = 18;
const RIN = 12.2;
const H = 6.2;
const PW = 1.64;
const PH = 1.23;
const PY = 1.95;
const OUTER_COUNT = 35;
const INNER_COUNT = 25;
const STEP = (Math.PI * 2) / OUTER_COUNT;
const SMALL_MEDIA_QUERY =
  "(max-width: 819px), (orientation: portrait) and (max-width: 1100px), (orientation: landscape) and (max-height: 500px)";

function mod(n, m) {
  return ((n % m) + m) % m;
}

function shortestAngleDiff(from, to) {
  return mod(to - from + Math.PI, Math.PI * 2) - Math.PI;
}

function easeOutQuad(t) {
  return 1 - (1 - t) * (1 - t);
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function easeOutQuart(t) {
  return 1 - Math.pow(1 - t, 4);
}

function easeOutExpo(t) {
  return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function createWallGradientTexture(stops) {
  const canvas = document.createElement("canvas");
  canvas.width = 4;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  const grad = ctx.createLinearGradient(0, 0, 0, 256);
  for (const [offset, color] of stops) {
    grad.addColorStop(offset, color);
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

const canvasCache = {
  floor: null,
  woodCeiling: null,
  glow: null,
  shadow: null,
  art: new Map(),
};

function createFloorGradientTexture() {
  if (!canvasCache.floor) {
    const size = 512;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const innerR = ((size / 2) * RIN) / R;
    const grad = ctx.createRadialGradient(size / 2, size / 2, innerR, size / 2, size / 2, size / 2);
    grad.addColorStop(0, "#D6DADF");
    grad.addColorStop(0.45, "#ECEEEF");
    grad.addColorStop(0.78, "#F5EAE2");
    grad.addColorStop(1, "#CFD4DA");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);
    canvasCache.floor = canvas;
  }
  const tex = new THREE.CanvasTexture(canvasCache.floor);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createWoodCeilingTexture() {
  if (!canvasCache.woodCeiling) {
    const size = 1024;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");

    // Dark gap base between individual polished slats/planks
    ctx.fillStyle = "#2E1A0E";
    ctx.fillRect(0, 0, size, size);

    const plankCount = 24;
    const slotH = size / plankCount;
    const gap = 5;
    const plankH = slotH - gap;
    const tones = [
      ["#A96A3A", "#C88952", "#9B5F32"],
      ["#B87642", "#D5965E", "#A66838"],
      ["#9E6034", "#BD7E49", "#8E542B"],
      ["#C2814B", "#DCA069", "#AF703E"],
      ["#B06E3C", "#CE8E57", "#9E6133"],
      ["#BA7A45", "#D79A63", "#A86A3B"],
    ];

    for (let i = 0; i < plankCount; i++) {
      const y = i * slotH + gap / 2;
      const [edgeTone, midTone, bottomTone] = tones[(i * 5 + 2) % tones.length];

      const plankGrad = ctx.createLinearGradient(0, y, 0, y + plankH);
      plankGrad.addColorStop(0, edgeTone);
      plankGrad.addColorStop(0.22, midTone);
      plankGrad.addColorStop(0.5, midTone);
      plankGrad.addColorStop(0.82, edgeTone);
      plankGrad.addColorStop(1, bottomTone);
      ctx.fillStyle = plankGrad;
      ctx.fillRect(0, y, size, plankH);

      for (let g = 0; g < 14; g++) {
        const gy = y + ((g + 0.5) / 14) * plankH;
        const alpha = 0.05 + ((i * 3 + g * 5) % 5) * 0.015;
        ctx.fillStyle =
          g % 3 === 0
            ? `rgba(68, 36, 16, ${alpha + 0.03})`
            : `rgba(255, 228, 192, ${alpha})`;
        ctx.fillRect(0, gy, size, 1.1 + ((i + g) % 2) * 0.8);
      }

      const sheen = ctx.createLinearGradient(0, y, 0, y + plankH);
      sheen.addColorStop(0, "rgba(255, 244, 226, 0.28)");
      sheen.addColorStop(0.16, "rgba(255, 244, 226, 0.06)");
      sheen.addColorStop(0.45, "rgba(255, 240, 214, 0.22)");
      sheen.addColorStop(0.65, "rgba(255, 240, 214, 0.04)");
      sheen.addColorStop(1, "rgba(38, 18, 8, 0.25)");
      ctx.fillStyle = sheen;
      ctx.fillRect(0, y, size, plankH);

      ctx.fillStyle = "rgba(255, 236, 206, 0.48)";
      ctx.fillRect(0, y, size, 1.5);
      ctx.fillStyle = "rgba(32, 16, 8, 0.52)";
      ctx.fillRect(0, y + plankH - 1.5, size, 1.5);

      const jointOffset = ((i * 211) % 340) + 110;
      for (let x = jointOffset; x < size; x += 360) {
        ctx.fillStyle = "rgba(36, 18, 8, 0.45)";
        ctx.fillRect(x, y, 2.5, plankH);
        ctx.fillStyle = "rgba(255, 232, 198, 0.28)";
        ctx.fillRect(x + 2.5, y, 1, plankH);
      }
    }

    const gloss = ctx.createLinearGradient(0, 0, size, size);
    gloss.addColorStop(0, "rgba(255, 244, 224, 0.04)");
    gloss.addColorStop(0.42, "rgba(255, 248, 235, 0.16)");
    gloss.addColorStop(0.55, "rgba(255, 244, 224, 0.05)");
    gloss.addColorStop(1, "rgba(62, 34, 16, 0.1)");
    ctx.fillStyle = gloss;
    ctx.fillRect(0, 0, size, size);

    canvasCache.woodCeiling = canvas;
  }

  const tex = new THREE.CanvasTexture(canvasCache.woodCeiling);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

function createPictureLightTexture() {
  if (!canvasCache.glow) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    ctx.save();
    ctx.translate(128, 186);
    ctx.scale(1, 1.3);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 128);
    grad.addColorStop(0, "rgba(232, 114, 52, 0.48)");
    grad.addColorStop(0.32, "rgba(240, 146, 86, 0.28)");
    grad.addColorStop(0.66, "rgba(245, 185, 142, 0.12)");
    grad.addColorStop(1, "rgba(245, 185, 142, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(-128, -220, 256, 440);
    ctx.restore();

    ctx.globalCompositeOperation = "destination-in";
    const mask = ctx.createLinearGradient(0, 0, 0, 512);
    mask.addColorStop(0, "rgba(255, 255, 255, 1)");
    mask.addColorStop(0.4, "rgba(255, 255, 255, 1)");
    mask.addColorStop(0.7, "rgba(255, 255, 255, 0.16)");
    mask.addColorStop(0.9, "rgba(255, 255, 255, 0)");
    mask.addColorStop(1, "rgba(255, 255, 255, 0)");
    ctx.fillStyle = mask;
    ctx.fillRect(0, 0, 256, 512);

    canvasCache.glow = canvas;
  }

  const tex = new THREE.CanvasTexture(canvasCache.glow);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createShadowTexture() {
  if (!canvasCache.shadow) {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    const grad = ctx.createRadialGradient(128, 128, 32, 128, 128, 128);
    grad.addColorStop(0, "rgba(23, 33, 43, 0.24)");
    grad.addColorStop(0.28, "rgba(23, 33, 43, 0.18)");
    grad.addColorStop(1, "rgba(23, 33, 43, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    canvasCache.shadow = canvas;
  }
  return new THREE.CanvasTexture(canvasCache.shadow);
}

function createContainedServiceTexture(image, cacheKey, maxAnisotropy) {
  let canvas = canvasCache.art.get(cacheKey);
  if (!canvas) {
    const CW = 1024;
    const CH = 768;
    canvas = document.createElement("canvas");
    canvas.width = CW;
    canvas.height = CH;
    const ctx = canvas.getContext("2d");

    const iw = image.naturalWidth || image.width;
    const ih = image.naturalHeight || image.height;
    const scale = Math.min(CW / iw, CH / ih);
    const dw = Math.round(iw * scale);
    const dh = Math.round(ih * scale);
    const dx = Math.round((CW - dw) / 2);
    const dy = Math.round((CH - dh) / 2);

    if (dy > 0) {
      ctx.drawImage(image, 0, 0, iw, Math.min(4, ih), 0, 0, CW, dy + 2);
      ctx.drawImage(image, 0, Math.max(0, ih - 4), iw, Math.min(4, ih), 0, dy + dh - 2, CW, CH - (dy + dh) + 2);
    }
    if (dx > 0) {
      ctx.drawImage(image, 0, 0, Math.min(4, iw), ih, 0, 0, dx + 2, CH);
      ctx.drawImage(image, Math.max(0, iw - 4), 0, Math.min(4, iw), ih, dx + dw - 2, 0, CW - (dx + dw) + 2, CH);
    }
    ctx.drawImage(image, dx, dy, dw, dh);
    canvasCache.art.set(cacheKey, canvas);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  tex.needsUpdate = true;
  return tex;
}

function drawLabelCanvas(canvas, service) {
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#C95638";
  ctx.font = '600 38px "DM Sans", "Segoe UI", sans-serif';
  ctx.fillText(`${service.number} · ${service.category}`, 16, 78);
  ctx.fillStyle = "#17212B";
  ctx.font = '700 50px "Manrope", "DM Sans", sans-serif';
  ctx.fillText(service.title, 16, 146);
  ctx.fillStyle = "rgba(23, 33, 43, 0.65)";
  ctx.font = '500 26px "DM Sans", "Segoe UI", sans-serif';
  ctx.fillText(service.tagline, 16, 210);
}

function getLayoutMetrics() {
  const small = window.matchMedia(SMALL_MEDIA_QUERY).matches;
  const portrait = window.innerHeight > window.innerWidth;
  const portraitSmall = small && portrait;
  const D = portraitSmall ? 0.14 + 0.9 * STEP : 0.14;
  return { small, portrait, portraitSmall, D };
}

function getWalkPose(metrics) {
  return metrics.portraitSmall
    ? { r: 15.4, yaw: -0.42, y: 1.9, pitch: -0.1 }
    : { r: 15.6, yaw: -0.3, y: 1.92, pitch: -0.12 };
}

function getFocusPose(wall, metrics) {
  if (wall === "outer") {
    return metrics.portraitSmall
      ? { r: R - 5.2, yaw: Math.PI / 2, y: PY - 0.88, pitch: 0 }
      : { r: R - 4.26, yaw: Math.PI / 2, y: PY - 0.34, pitch: 0 };
  }
  return metrics.portraitSmall
    ? { r: RIN + 5.2, yaw: -Math.PI / 2, y: PY - 0.88, pitch: 0 }
    : { r: RIN + 4.26, yaw: -Math.PI / 2, y: PY - 0.34, pitch: 0 };
}

function AccordionRow({ title, body, isOpen, onToggle }) {
  const innerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useLayoutEffect(() => {
    if (!innerRef.current) return;
    setHeight(isOpen ? innerRef.current.scrollHeight : 0);
  }, [isOpen, body]);

  return (
    <div className="s-acc-item">
      <button
        type="button"
        className="s-acc-trigger"
        aria-expanded={isOpen}
        onClick={onToggle}
      >
        <span>{title}</span>
        <span className={`s-acc-plus${isOpen ? " s-acc-plus--open" : ""}`} aria-hidden="true">+</span>
      </button>
      <div className="s-acc-panel" style={{ height: `${height}px` }}>
        <div className="s-acc-body" ref={innerRef}>
          {body}
        </div>
      </div>
    </div>
  );
}

export default function ServicesGalleryPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const initialLocationKeyRef = useRef(location.key);

  const stageRef = useRef(null);
  const captionRef = useRef(null);
  const headlineRef = useRef(null);
  const enterLinkRef = useRef(null);
  const detailVisualRef = useRef(null);
  const pageScrollRef = useRef(null);

  const [viewMode, setViewMode] = useState("gallery"); // "gallery" | "list" | "detail"
  const [isReady, setIsReady] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [isHoveringArt, setIsHoveringArt] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [pillState, setPillState] = useState({ show: false, x: 0, y: 0 });
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [lastViewedIdx, setLastViewedIdx] = useState(0);

  // Detail page state
  const [selectedFocus, setSelectedFocus] = useState("");
  const [selectedTimeline, setSelectedTimeline] = useState(projectTimelineOptions[1]);
  const [selectedEngagement, setSelectedEngagement] = useState(projectEngagementOptions[0]);
  const [selectedTier, setSelectedTier] = useState(serviceTierOptions[1].label);
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState(0);
  const [detailReady, setDetailReady] = useState(false);
  const [imageLanded, setImageLanded] = useState(true);

  // Brief Bag / Shortlist Drawer & Search Modal
  const [bagOpen, setBagOpen] = useState(false);
  const [bagItems, setBagItems] = useState([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const viewModeRef = useRef(viewMode);
  viewModeRef.current = viewMode;
  const bagOpenRef = useRef(bagOpen);
  bagOpenRef.current = bagOpen;
  const searchOpenRef = useRef(searchOpen);
  searchOpenRef.current = searchOpen;

  const sceneCtrlRef = useRef(null);
  const detailTimersRef = useRef([]);

  const activeService = services[activeServiceIdx] || services[0];
  const activeConfig = serviceEnquiryConfig[activeService.title];

  const totalBagCount = useMemo(
    () => bagItems.reduce((sum, item) => sum + item.qty, 0),
    [bagItems],
  );

  // Sync default focus option when switching service
  useEffect(() => {
    const cfg = serviceEnquiryConfig[activeService.title];
    setSelectedFocus(cfg?.focusOptions?.[0] || "");
    setQty(1);
    setOpenAccordion(0);
  }, [activeService.title]);

  const clearDetailTimers = useCallback(() => {
    for (const id of detailTimersRef.current) {
      window.clearTimeout(id);
    }
    detailTimersRef.current = [];
  }, []);

  const runFlyer = useCallback((serviceImage, serviceBg, sourceRect) => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !sourceRect || !detailVisualRef.current) {
      setImageLanded(true);
      setDetailReady(true);
      return;
    }

    setImageLanded(false);
    setDetailReady(false);

    const flyer = document.createElement("div");
    flyer.className = "s-flyer";
    flyer.style.left = `${sourceRect.left}px`;
    flyer.style.top = `${sourceRect.top}px`;
    flyer.style.width = `${sourceRect.width}px`;
    flyer.style.height = `${sourceRect.height}px`;
    flyer.style.backgroundColor = serviceBg || "#ffffff";
    flyer.style.backgroundImage = `url("${serviceImage}")`;
    document.body.appendChild(flyer);

    requestAnimationFrame(() => {
      const targetRect = detailVisualRef.current?.getBoundingClientRect();
      if (!targetRect || !targetRect.width || !targetRect.height) {
        flyer.remove();
        setImageLanded(true);
        setDetailReady(true);
        return;
      }

      const dx = targetRect.left - sourceRect.left;
      const dy = targetRect.top - sourceRect.top;
      const sx = targetRect.width / Math.max(1, sourceRect.width);
      const sy = targetRect.height / Math.max(1, sourceRect.height);

      const anim = flyer.animate(
        [
          { transform: "translate(0px, 0px) scale(1, 1)" },
          { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})` },
        ],
        {
          duration: 300,
          easing: "cubic-bezier(0.25, 0.75, 0.25, 1)",
          fill: "forwards",
        },
      );

      anim.onfinish = () => {
        setImageLanded(true);
        flyer.remove();
      };
      anim.oncancel = () => {
        setImageLanded(true);
        flyer.remove();
      };
    });

    const tId = window.setTimeout(() => {
      setDetailReady(true);
    }, 1000);
    detailTimersRef.current.push(tId);
  }, []);

  const openServiceDetail = useCallback(
    (serviceIdx, sourceRect) => {
      clearDetailTimers();
      setActiveServiceIdx(serviceIdx);
      setLastViewedIdx(serviceIdx);
      setViewMode("detail");
      setPillState((prev) => ({ ...prev, show: false }));
      if (pageScrollRef.current) {
        pageScrollRef.current.scrollTop = 0;
      }
      requestAnimationFrame(() => {
        runFlyer(services[serviceIdx].image, services[serviceIdx].imageBg, sourceRect);
      });
    },
    [clearDetailTimers, runFlyer],
  );

  const openListView = useCallback(() => {
    clearDetailTimers();
    setViewMode("list");
    setPillState((prev) => ({ ...prev, show: false }));
  }, [clearDetailTimers]);

  const backToGallery = useCallback(() => {
    clearDetailTimers();
    setViewMode("gallery");
    setDetailReady(false);
    setImageLanded(true);
    sceneCtrlRef.current?.focusNearestOuterService(lastViewedIdx);
  }, [clearDetailTimers, lastViewedIdx]);

  // Reposition "ENTER THE COLLECTION ->" relative to the condensed headline right edge
  const positionEnterLink = useCallback(() => {
    const cap = captionRef.current;
    const h1 = headlineRef.current;
    const link = enterLinkRef.current;
    if (!cap || !h1 || !link) return;

    if (window.matchMedia(SMALL_MEDIA_QUERY).matches) {
      link.style.left = "";
      return;
    }

    const u = Math.min(window.innerWidth / 1440, window.innerHeight / 900);
    const capRect = cap.getBoundingClientRect();
    const h1Rect = h1.getBoundingClientRect();
    link.style.left = `${Math.round(h1Rect.right - capRect.left + 26 * u)}px`;
  }, []);

  useEffect(() => {
    positionEnterLink();
    window.addEventListener("resize", positionEnterLink);
    document.fonts?.ready?.then(positionEnterLink);
    return () => window.removeEventListener("resize", positionEnterLink);
  }, [positionEnterLink]);

  // Main WebGL Three.js 3D Curved Gallery setup
  useEffect(() => {
    const container = stageRef.current;
    if (!container) return undefined;

    let disposed = false;
    let rafId = 0;
    const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let metrics = getLayoutMetrics();
    const walkPose0 = getWalkPose(metrics);

    const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#E8EAEC");
    scene.fog = new THREE.Fog("#E8EAEC", 12, 48);

    const aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const camera = new THREE.PerspectiveCamera(
      window.innerWidth >= window.innerHeight ? 56 : 70,
      aspect,
      0.05,
      100,
    );

    const hemi = new THREE.HemisphereLight(0xfffdf6, 0xe9cfa6, 1.55);
    const amb = new THREE.AmbientLight(0xfff6e6, 0.55);
    scene.add(hemi, amb);

    // Room geometry & gradient textures (white, soft orange & light cement grey)
    const outerWallTex = createWallGradientTexture([
      [0, "#CFD4D8"],
      [0.2, "#EAECEF"],
      [0.5, "#F6F4F1"],
      [0.72, "#F3E8E0"],
      [0.88, "#E3E6E9"],
      [1, "#C8CED4"],
    ]);
    const innerWallTex = createWallGradientTexture([
      [0, "#C9CFD5"],
      [0.26, "#E4E7EA"],
      [0.58, "#F8F7F4"],
      [0.8, "#F1E5DC"],
      [1, "#C3C9D0"],
    ]);
    const floorTex = createFloorGradientTexture();
    const ceilingTex = createWoodCeilingTexture();
    ceilingTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const glowTex = createPictureLightTexture();
    const shadowTex = createShadowTexture();

    const outerGeo = new THREE.CylinderGeometry(R, R, H, 96, 1, true);
    const outerMat = new THREE.MeshBasicMaterial({ map: outerWallTex, side: THREE.BackSide });
    const outerMesh = new THREE.Mesh(outerGeo, outerMat);
    outerMesh.position.y = H / 2;
    scene.add(outerMesh);

    const innerGeo = new THREE.CylinderGeometry(RIN, RIN, H, 72, 1, true);
    const innerMat = new THREE.MeshBasicMaterial({ map: innerWallTex, side: THREE.FrontSide });
    const innerMesh = new THREE.Mesh(innerGeo, innerMat);
    innerMesh.position.y = H / 2;
    scene.add(innerMesh);

    const floorGeo = new THREE.CircleGeometry(R, 96);
    const floorMat = new THREE.MeshBasicMaterial({ map: floorTex });
    const floorMesh = new THREE.Mesh(floorGeo, floorMat);
    floorMesh.rotation.x = -Math.PI / 2;
    scene.add(floorMesh);

    const ceilGeo = new THREE.CircleGeometry(R, 96);
    const ceilMat = new THREE.MeshBasicMaterial({ map: ceilingTex, side: THREE.BackSide });
    const ceilMesh = new THREE.Mesh(ceilGeo, ceilMat);
    ceilMesh.rotation.x = -Math.PI / 2;
    ceilMesh.position.y = H;
    scene.add(ceilMesh);

    // Shared geometries for frames
    const frameGeo = new THREE.BoxGeometry(PW + 0.07, PH + 0.07, 0.06);
    const frameMat = new THREE.MeshBasicMaterial({ color: "#2F3640" });
    const artGeo = new THREE.PlaneGeometry(PW, PH);
    const shadowGeo = new THREE.PlaneGeometry(1.25 * PW, 1.18 * PH);
    const shadowMat = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
    const labelGeo = new THREE.PlaneGeometry(1.12, (1.12 * 260) / 640);

    function createBentGlowGeometry(rr, sign) {
      const geo = new THREE.PlaneGeometry(1.75 * PW, 1.6 * PH, 12, 1);
      const pos = geo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const zOffset = sign * (rr - Math.sqrt(Math.max(0.01, rr * rr - x * x)));
        pos.setZ(i, zOffset);
      }
      pos.needsUpdate = true;
      return geo;
    }

    const outerGlowGeo = createBentGlowGeometry(17.98, 1);
    const innerGlowGeo = createBentGlowGeometry(12.22, -1);
    const glowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      fog: true,
    });

    // Label textures per service (redrawn after fonts load)
    const labelEntries = services.map((service) => {
      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 260;
      drawLabelCanvas(canvas, service);
      const tex = new THREE.CanvasTexture(canvas);
      tex.colorSpace = THREE.SRGBColorSpace;
      const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
      return { canvas, tex, mat, service };
    });

    // Art textures per service (fitted into 4:3 frames with edge-matched fill)
    const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
    const imgLoader = new THREE.ImageLoader();
    const artMaterials = services.map(() => new THREE.MeshBasicMaterial({ color: "#ffffff" }));

    const texturePromises = services.map((service, index) => {
      if (canvasCache.art.has(service.image)) {
        const tex = new THREE.CanvasTexture(canvasCache.art.get(service.image));
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = maxAnisotropy;
        tex.needsUpdate = true;
        artMaterials[index].map = tex;
        artMaterials[index].needsUpdate = true;
        return Promise.resolve();
      }
      return new Promise((resolve) => {
        imgLoader.load(
          service.image,
          (img) => {
            if (disposed) {
              resolve();
              return;
            }
            const tex = createContainedServiceTexture(img, service.image, maxAnisotropy);
            artMaterials[index].map = tex;
            artMaterials[index].needsUpdate = true;
            resolve();
          },
          undefined,
          () => resolve(),
        );
      });
    });

    const frameSlots = [];
    const hitMeshes = [];

    function addFrameSlot(wall, angle, serviceIdx) {
      const rr = wall === "outer" ? 17.98 : 12.22;
      const group = new THREE.Group();
      const gx = rr * Math.cos(angle);
      const gz = rr * Math.sin(angle);
      group.position.set(gx, 0, gz);
      if (wall === "outer") {
        group.lookAt(0, 0, 0);
      } else {
        group.lookAt(gx * 2, 0, gz * 2);
      }

      const glowMesh = new THREE.Mesh(wall === "outer" ? outerGlowGeo : innerGlowGeo, glowMat);
      glowMesh.position.set(0, PY + 0.276 * PH, 0.005);
      group.add(glowMesh);

      const shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.set(0.05, PY - 0.06, 0.015);
      group.add(shadowMesh);

      const frameMesh = new THREE.Mesh(frameGeo, frameMat);
      frameMesh.position.set(0, PY, 0.05);
      group.add(frameMesh);

      const artMesh = new THREE.Mesh(artGeo, artMaterials[serviceIdx]);
      artMesh.position.set(0, PY, 0.083);
      group.add(artMesh);

      const labelMesh = new THREE.Mesh(labelGeo, labelEntries[serviceIdx].mat);
      labelMesh.position.set(-PW / 2 + 0.56, PY - PH / 2 - 0.36, 0.025);
      group.add(labelMesh);

      scene.add(group);

      const slot = {
        wall,
        angle,
        serviceIdx,
        artMesh,
      };
      artMesh.userData.slot = slot;
      frameSlots.push(slot);
      hitMeshes.push(artMesh);
    }

    for (let s = 0; s < OUTER_COUNT; s++) {
      addFrameSlot("outer", -s * ((Math.PI * 2) / OUTER_COUNT), s % services.length);
    }
    for (let k = 0; k < INNER_COUNT; k++) {
      addFrameSlot("inner", -(k + 0.5) * ((Math.PI * 2) / INNER_COUNT), (k + 2) % services.length);
    }

    // Camera state & animation state
    const pose = {
      th: metrics.D,
      r: walkPose0.r,
      yaw: walkPose0.yaw,
      y: walkPose0.y,
      pitch: walkPose0.pitch,
    };
    let targetTh = metrics.D;
    let focusedSlot = null;
    let glide = null; // { from, to, start, duration, toFocusSlot }
    let intro = {
      started: false,
      active: false,
      start: 0,
      duration: 1400,
      fromTh: metrics.D + 0.16,
      fromR: walkPose0.r - 0.35,
    };

    if (!reducedMotion()) {
      pose.th = intro.fromTh;
      pose.r = intro.fromR;
    }

    function applyCameraFromPose() {
      const px = pose.r * Math.cos(pose.th);
      const pz = pose.r * Math.sin(pose.th);
      const tx = Math.sin(pose.th);
      const tz = -Math.cos(pose.th);
      const nx = Math.cos(pose.th);
      const nz = Math.sin(pose.th);
      const dx = Math.cos(pose.yaw) * tx + Math.sin(pose.yaw) * nx;
      const dz = Math.cos(pose.yaw) * tz + Math.sin(pose.yaw) * nz;
      camera.position.set(px, pose.y, pz);
      camera.lookAt(px + dx, pose.y + pose.pitch, pz + dz);
      camera.updateMatrixWorld();
    }

    function projectSlotScreenRect(slot) {
      const halfW = PW / 2;
      const halfH = PH / 2;
      const corners = [
        new THREE.Vector3(-halfW, -halfH, 0),
        new THREE.Vector3(halfW, -halfH, 0),
        new THREE.Vector3(halfW, halfH, 0),
        new THREE.Vector3(-halfW, halfH, 0),
      ];
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;
      const width = window.innerWidth;
      const height = window.innerHeight;
      for (const c of corners) {
        c.applyMatrix4(slot.artMesh.matrixWorld);
        c.project(camera);
        const sx = (c.x * 0.5 + 0.5) * width;
        const sy = (-c.y * 0.5 + 0.5) * height;
        if (sx < minX) minX = sx;
        if (sy < minY) minY = sy;
        if (sx > maxX) maxX = sx;
        if (sy > maxY) maxY = sy;
      }
      return {
        left: minX,
        top: minY,
        width: Math.max(10, maxX - minX),
        height: Math.max(10, maxY - minY),
      };
    }

    function startGlide(toPose, slotTarget) {
      const dur = reducedMotion() ? 0 : 950;
      if (dur === 0) {
        pose.th = toPose.th;
        pose.r = toPose.r;
        pose.yaw = toPose.yaw;
        pose.y = toPose.y;
        pose.pitch = toPose.pitch;
        targetTh = toPose.th;
        focusedSlot = slotTarget;
        setIsFocused(Boolean(slotTarget));
        if (slotTarget) {
          setActiveServiceIdx(slotTarget.serviceIdx);
          setLastViewedIdx(slotTarget.serviceIdx);
        }
        glide = null;
        return;
      }
      glide = {
        from: { ...pose },
        to: { ...toPose },
        start: performance.now(),
        duration: dur,
        slotTarget,
      };
      focusedSlot = slotTarget;
      setIsFocused(Boolean(slotTarget));
      if (slotTarget) {
        setActiveServiceIdx(slotTarget.serviceIdx);
        setLastViewedIdx(slotTarget.serviceIdx);
      }
    }

    function focusSlot(slot) {
      intro.active = false;
      const fPose = getFocusPose(slot.wall, metrics);
      const nearestTh = pose.th + shortestAngleDiff(pose.th, slot.angle);
      startGlide({ th: nearestTh, ...fPose }, slot);
    }

    function stepBackToWalk() {
      if (!focusedSlot) return;
      const wPose = getWalkPose(metrics);
      const backTh = pose.th + metrics.D;
      targetTh = backTh;
      startGlide({ th: backTh, ...wPose }, null);
      setPillState((prev) => ({ ...prev, show: false }));
    }

    function stepGallerySlot(dir) {
      if (viewModeRef.current !== "gallery" || bagOpenRef.current || searchOpenRef.current) return;
      if (focusedSlot) {
        stepBackToWalk();
      }
      targetTh = (Math.round((targetTh - metrics.D) / STEP) - dir) * STEP + metrics.D;
    }

    function focusNearestOuterService(serviceIdx) {
      const candidates = frameSlots.filter(
        (s) => s.wall === "outer" && s.serviceIdx === serviceIdx,
      );
      if (!candidates.length) return;
      let best = candidates[0];
      let bestDist = Math.abs(shortestAngleDiff(pose.th, best.angle));
      for (const c of candidates) {
        const d = Math.abs(shortestAngleDiff(pose.th, c.angle));
        if (d < bestDist) {
          best = c;
          bestDist = d;
        }
      }
      focusSlot(best);
    }

    sceneCtrlRef.current = {
      stepSlot: stepGallerySlot,
      stepBack: stepBackToWalk,
      focusNearestOuterService,
    };

    // Start opening animation once textures & fonts ready (or 4s failsafe)
    const startEntrance = () => {
      if (disposed || intro.started) return;
      intro.started = true;
      for (const entry of labelEntries) {
        drawLabelCanvas(entry.canvas, entry.service);
        entry.tex.needsUpdate = true;
      }
      setIsReady(true);

      const requestedService = searchParams.get("service");
      const reqIdx = requestedService
        ? services.findIndex((s) => s.title.toLowerCase() === requestedService.toLowerCase())
        : -1;

      if (reducedMotion()) {
        const wPose = getWalkPose(metrics);
        pose.th = metrics.D;
        pose.r = wPose.r;
        targetTh = metrics.D;
        if (reqIdx >= 0) {
          focusNearestOuterService(reqIdx);
        }
        return;
      }

      intro.active = true;
      intro.start = performance.now();
      if (reqIdx >= 0) {
        window.setTimeout(() => {
          if (!disposed && viewModeRef.current === "gallery") {
            focusNearestOuterService(reqIdx);
          }
        }, 700);
      }
    };

    const failsafeId = window.setTimeout(startEntrance, 4000);
    Promise.all([
      ...texturePromises,
      document.fonts ? document.fonts.ready : Promise.resolve(),
    ]).then(() => {
      window.clearTimeout(failsafeId);
      startEntrance();
    });

    // Pointer, wheel & raycaster interaction
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDownInfo = null;
    let draggingNow = false;

    function hitTest(clientX, clientY) {
      pointerNdc.x = (clientX / window.innerWidth) * 2 - 1;
      pointerNdc.y = -(clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      return hits.length ? hits[0].object.userData.slot : null;
    }

    function onWheel(e) {
      if (viewModeRef.current !== "gallery" || bagOpenRef.current || searchOpenRef.current) return;
      e.preventDefault();
      if (focusedSlot) {
        stepBackToWalk();
      }
      intro.active = false;
      const mult = e.deltaMode === 1 ? 33 : 1;
      targetTh += -e.deltaY * mult * 0.0016;
    }

    function onPointerDown(e) {
      if (viewModeRef.current !== "gallery" || bagOpenRef.current || searchOpenRef.current) return;
      if (e.button !== 0 && e.pointerType === "mouse") return;
      pointerDownInfo = {
        x: e.clientX,
        y: e.clientY,
        startTarget: targetTh,
      };
      draggingNow = false;
      container.setPointerCapture?.(e.pointerId);
    }

    function onPointerMove(e) {
      if (viewModeRef.current !== "gallery" || bagOpenRef.current || searchOpenRef.current) return;

      if (pointerDownInfo) {
        const dx = e.clientX - pointerDownInfo.x;
        const dy = e.clientY - pointerDownInfo.y;
        if (!draggingNow && Math.hypot(dx, dy) > 6) {
          draggingNow = true;
          setIsDragging(true);
          if (focusedSlot) stepBackToWalk();
          intro.active = false;
        }
        if (draggingNow) {
          const factor = metrics.small ? 0.0042 : 0.0022;
          const delta = Math.abs(dx) > Math.abs(dy) ? dx : dy;
          targetTh = pointerDownInfo.startTarget + delta * factor;
          setPillState((prev) => (prev.show ? { ...prev, show: false } : prev));
          return;
        }
      }

      if (e.pointerType === "mouse") {
        const slot = hitTest(e.clientX, e.clientY);
        setIsHoveringArt(Boolean(slot));
        if (!metrics.small && focusedSlot && slot === focusedSlot) {
          setPillState({ show: true, x: e.clientX, y: e.clientY });
        } else if (!metrics.small) {
          setPillState((prev) => (prev.show ? { ...prev, show: false } : prev));
        }
      }
    }

    function onPointerUp(e) {
      if (!pointerDownInfo) return;
      const wasDragging = draggingNow;
      pointerDownInfo = null;
      draggingNow = false;
      setIsDragging(false);

      if (wasDragging || viewModeRef.current !== "gallery") return;

      const slot = hitTest(e.clientX, e.clientY);
      if (!focusedSlot) {
        if (slot) focusSlot(slot);
      } else if (slot === focusedSlot) {
        const rect = projectSlotScreenRect(slot);
        openServiceDetail(slot.serviceIdx, rect);
      } else if (slot) {
        focusSlot(slot);
      } else {
        stepBackToWalk();
      }
    }

    function onResize() {
      metrics = getLayoutMetrics();
      const w = window.innerWidth;
      const h = Math.max(1, window.innerHeight);
      camera.fov = w >= h ? 56 : 70;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h);

      if (!glide && !intro.active) {
        const targetPose = focusedSlot
          ? getFocusPose(focusedSlot.wall, metrics)
          : getWalkPose(metrics);
        pose.r = targetPose.r;
        pose.yaw = targetPose.yaw;
        pose.y = targetPose.y;
        pose.pitch = targetPose.pitch;
      }
    }

    const domEl = renderer.domElement;
    domEl.addEventListener("wheel", onWheel, { passive: false });
    domEl.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("resize", onResize);

    // Animation loop
    let lastTime = performance.now();
    function tick(now) {
      if (disposed) return;
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.1, (now - lastTime) / 1000);
      lastTime = now;

      if (intro.active) {
        const t = Math.min(1, (now - intro.start) / intro.duration);
        const e = easeOutExpo(t);
        const wPose = getWalkPose(metrics);
        pose.th = intro.fromTh + (metrics.D - intro.fromTh) * e;
        pose.r = intro.fromR + (wPose.r - intro.fromR) * e;
        pose.yaw = wPose.yaw;
        pose.y = wPose.y;
        pose.pitch = wPose.pitch;
        targetTh = pose.th;
        if (t >= 1) {
          intro.active = false;
          targetTh = metrics.D;
        }
      } else if (glide) {
        const t = Math.min(1, (now - glide.start) / glide.duration);
        const eTh = easeOutQuart(t);
        const eYaw = easeOutQuad(t);
        const eBody = easeOutCubic(t);
        pose.th = glide.from.th + (glide.to.th - glide.from.th) * eTh;
        pose.yaw =
          glide.from.yaw + shortestAngleDiff(glide.from.yaw, glide.to.yaw) * eYaw;
        pose.r = glide.from.r + (glide.to.r - glide.from.r) * eBody;
        pose.y = glide.from.y + (glide.to.y - glide.from.y) * eBody;
        pose.pitch = glide.from.pitch + (glide.to.pitch - glide.from.pitch) * eBody;
        targetTh = pose.th;
        if (t >= 1) {
          glide = null;
        }
      } else if (!focusedSlot) {
        if (reducedMotion()) {
          pose.th = targetTh;
        } else {
          pose.th += (targetTh - pose.th) * (1 - Math.exp(-dt / 0.36));
        }
      }

      applyCameraFromPose();
      renderer.render(scene, camera);

      // On small screens, automatically center the OPEN SERVICE pill over the focused service
      if (metrics.small && focusedSlot && !glide && viewModeRef.current === "gallery") {
        const rect = projectSlotScreenRect(focusedSlot);
        setPillState({
          show: true,
          x: rect.left + rect.width * 0.5,
          y: rect.top + rect.height * 0.55,
        });
      }
    }

    applyCameraFromPose();
    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearTimeout(failsafeId);
      domEl.removeEventListener("wheel", onWheel);
      domEl.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);

      outerGeo.dispose();
      outerMat.dispose();
      outerWallTex.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      innerWallTex.dispose();
      floorGeo.dispose();
      floorMat.dispose();
      floorTex.dispose();
      ceilGeo.dispose();
      ceilMat.dispose();
      ceilingTex.dispose();
      frameGeo.dispose();
      frameMat.dispose();
      artGeo.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      shadowTex.dispose();
      labelGeo.dispose();
      outerGlowGeo.dispose();
      innerGlowGeo.dispose();
      glowMat.dispose();
      glowTex.dispose();
      for (const m of artMaterials) {
        m.map?.dispose();
        m.dispose();
      }
      for (const entry of labelEntries) {
        entry.tex.dispose();
        entry.mat.dispose();
      }
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Global keyboard shortcuts (arrows, Esc, Cmd/Ctrl+K)
  useEffect(() => {
    function onKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
        return;
      }

      if (e.key === "Escape") {
        if (searchOpenRef.current) {
          setSearchOpen(false);
          return;
        }
        if (bagOpenRef.current) {
          setBagOpen(false);
          return;
        }
        if (viewModeRef.current === "detail" || viewModeRef.current === "list") {
          backToGallery();
          return;
        }
        sceneCtrlRef.current?.stepBack();
        return;
      }

      if (viewModeRef.current === "gallery" && !bagOpenRef.current && !searchOpenRef.current) {
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          sceneCtrlRef.current?.stepSlot(1);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          sceneCtrlRef.current?.stepSlot(-1);
        }
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [backToGallery]);

  useEffect(() => clearDetailTimers, [clearDetailTimers]);

  // Return to 3D gallery if user clicks Services nav link while in List or Detail view
  useEffect(() => {
    if (location.key === initialLocationKeyRef.current) return;
    initialLocationKeyRef.current = location.key;
    if (viewModeRef.current !== "gallery") {
      backToGallery();
    }
  }, [location.key, backToGallery]);

  // Clear ?service param after initial read so subsequent navigation stays clean
  useEffect(() => {
    if (searchParams.has("service")) {
      const t = window.setTimeout(() => setSearchParams({}, { replace: true }), 800);
      return () => window.clearTimeout(t);
    }
    return undefined;
  }, [searchParams, setSearchParams]);

  const handleAddToBag = () => {
    const key = `${activeService.number}|${selectedFocus}|${selectedTimeline}|${selectedEngagement}|${selectedTier}`;
    setBagItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, qty: Math.min(9, item.qty + qty), isNew: false }
            : { ...item, isNew: false },
        );
      }
      return [
        ...prev.map((i) => ({ ...i, isNew: false })),
        {
          key,
          serviceIdx: activeServiceIdx,
          title: activeService.title,
          category: activeService.category,
          image: activeService.image,
          focus: selectedFocus,
          timeline: selectedTimeline,
          engagement: selectedEngagement,
          tier: selectedTier,
          qty,
          isNew: true,
        },
      ];
    });
    setBagOpen(true);
  };

  const handleDirectEnquiry = () => {
    const params = new URLSearchParams({
      service: activeService.title,
    });
    navigate(`/project-enquiry?${params.toString()}`);
  };

  const handleProceedFromBag = () => {
    if (!bagItems.length) return;
    const primary = bagItems[0];
    const summaryLines = bagItems.map(
      (item, idx) =>
        `${idx + 1}. ${item.title} (${item.qty}x) — Focus: ${item.focus}, Tier: ${item.tier}, Timeline: ${item.timeline}, Model: ${item.engagement}`,
    );
    const params = new URLSearchParams({
      service: primary.title,
      focus: primary.focus,
      timeline: primary.timeline,
      tier: primary.tier,
      engagement: primary.engagement,
      brief: summaryLines.join("\n"),
    });
    setBagOpen(false);
    navigate(`/project-enquiry?${params.toString()}`);
  };

  const exploreCards = useMemo(() => {
    return [0, 1, 2, 3].map((offset) => {
      const idx = (activeServiceIdx + offset) % services.length;
      return { idx, service: services[idx] };
    });
  }, [activeServiceIdx]);

  const filteredSearchServices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return services.map((service, idx) => ({ service, idx }));
    return services
      .map((service, idx) => ({ service, idx }))
      .filter(
        ({ service }) =>
          service.title.toLowerCase().includes(q) ||
          service.category.toLowerCase().includes(q) ||
          service.short.toLowerCase().includes(q),
      );
  }, [searchQuery]);

  const stageClass = `s-stage${isDragging ? " s-stage--grabbing" : isHoveringArt ? " s-stage--pointer" : ""}`;

  return (
    <div className="services-gallery-root">
      {/* 3D Gallery Stage */}
      <div
        id="gallery"
        ref={stageRef}
        className={stageClass}
        aria-label="Qyzen 3D services gallery passage"
      />
      <div id="veil" className={`s-veil${isReady ? " s-veil--off" : ""}`} aria-hidden="true" />

      {/* Gallery HUD overlay */}
      <div className={`s-gui${viewMode !== "gallery" ? " s-gui--hidden" : ""}`}>
        <div className="s-arrows">
          <button
            type="button"
            className="s-arrow-btn"
            aria-label="Previous service"
            onClick={() => sceneCtrlRef.current?.stepSlot(-1)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M19 12H5M11 6l-6 6 6 6" />
            </svg>
          </button>
          <button
            type="button"
            className="s-arrow-btn"
            aria-label="Next service"
            onClick={() => sceneCtrlRef.current?.stepSlot(1)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </button>
        </div>

        <div className="s-caption" ref={captionRef}>
          <p className="s-kicker">
            <span className="s-mask">
              <span className={isReady ? "s-intro-line" : ""} style={{ "--intro-delay": "370ms" }}>
                YOU ARE WALKING PAST
              </span>
            </span>
          </p>
          <div className="s-headline-row">
            <span className="s-mask s-mask--headline">
              <h1
                ref={headlineRef}
                className={`s-headline${isReady ? " s-intro-line" : ""}`}
                style={{ "--intro-delay": "430ms" }}
              >
                QYZEN SERVICES
              </h1>
            </span>
            <button
              type="button"
              ref={enterLinkRef}
              className={`s-enter-link${isReady ? " s-intro-fade" : ""}`}
              style={{ "--intro-delay": "490ms" }}
              onClick={openListView}
            >
              ENTER THE COLLECTION →
            </button>
          </div>
        </div>
      </div>

      {/* Hover / Focus Pill */}
      <div
        className={`s-open-pill${pillState.show && viewMode === "gallery" ? " s-open-pill--show" : ""}`}
        style={{ left: `${pillState.x}px`, top: `${pillState.y}px` }}
        aria-hidden="true"
      >
        OPEN THE SERVICE
      </div>

      {/* Service Detail Page (#service-page) */}
      <section
        id="page"
        ref={pageScrollRef}
        className={`s-page${viewMode === "detail" ? " s-page--open" : ""}`}
        aria-hidden={viewMode !== "detail"}
      >
        <div className="s-page__wrap">
          <div className="s-page__left">
            <div className="s-page__sticky">
              <div
                ref={detailVisualRef}
                className={`s-detail-visual${imageLanded ? "" : " s-detail-visual--hidden"}`}
                style={{
                  backgroundColor: activeService.imageBg || "#ffffff",
                  backgroundImage: `url("${activeService.image}")`,
                }}
                role="img"
                aria-label={`${activeService.title} illustration`}
              />
              <div className={`s-detail-meta${detailReady ? "" : " s-delayed-hidden"}`}>
                <span>{activeService.number} / 05</span>
                <button
                  type="button"
                  className="s-detail-meta__action"
                  onClick={backToGallery}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
                    <path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12" />
                  </svg>
                  <span>View in hall</span>
                </button>
                <button
                  type="button"
                  className="s-detail-meta__action"
                  onClick={handleAddToBag}
                  aria-label="Bookmark service into brief"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <div className={`s-page__right${detailReady ? "" : " s-delayed-hidden"}`}>
            <h2 className="s-detail-title">{activeService.title}</h2>
            <p className="s-detail-sub">Qyzen Software Solutions · {activeService.category}</p>
            <p className="s-detail-desc">{activeService.detailDescription}</p>
            <ul className="s-detail-highlights">
              {activeService.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <p className="s-detail-price">Tailored Scope · Chennai &amp; Remote</p>

            <div className="s-buy-row">
              <button type="button" className="s-add-btn" onClick={handleDirectEnquiry}>
                {activeService.cta} ↗
              </button>
            </div>

            <div className="s-accordions">
              <AccordionRow
                title="Deliverables & Scope"
                body={activeService.deliverablesNote}
                isOpen={openAccordion === 0}
                onToggle={() => setOpenAccordion((v) => (v === 0 ? -1 : 0))}
              />
              <AccordionRow
                title="Delivery Process"
                body={activeService.deliveryWindow}
                isOpen={openAccordion === 1}
                onToggle={() => setOpenAccordion((v) => (v === 1 ? -1 : 1))}
              />
              <AccordionRow
                title="Support & Handover"
                body={activeService.supportPolicy}
                isOpen={openAccordion === 2}
                onToggle={() => setOpenAccordion((v) => (v === 2 ? -1 : 2))}
              />
            </div>
          </div>
        </div>

        <div className={`s-band${detailReady ? "" : " s-delayed-hidden"}`}>
          <h3 className="s-band__title">GET THE COLLECTION</h3>
          <div className="s-band__row">
            {exploreCards.map(({ idx, service }) => (
              <button
                type="button"
                key={service.number}
                className="s-card"
                onClick={(e) => {
                  const imgEl = e.currentTarget.querySelector(".s-card__img");
                  openServiceDetail(idx, imgEl?.getBoundingClientRect());
                }}
              >
                <div
                  className="s-card__img"
                  style={{
                    backgroundColor: service.imageBg || "#ffffff",
                    backgroundImage: `url("${service.image}")`,
                  }}
                />
                <span className="s-card__title">{service.title}</span>
                <span className="s-card__sub">{service.category}</span>
                <span className="s-card__meta">{service.number} · {service.tagline}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* List View (#service-list) */}
      <section
        id="list"
        className={`s-list${viewMode === "list" ? " s-list--open" : ""}`}
        aria-hidden={viewMode !== "list"}
      >
        <div className="s-list__header">
          <h2 className="s-list__title">QYZEN SERVICES — ALL CAPABILITIES</h2>
          <button type="button" className="s-list__back" onClick={backToGallery}>
            ← RETURN TO 3D GALLERY
          </button>
        </div>
        <div className="s-list__grid">
          {services.map((service, idx) => (
            <button
              type="button"
              key={service.number}
              className="s-card"
              onClick={(e) => {
                const imgEl = e.currentTarget.querySelector(".s-card__img");
                openServiceDetail(idx, imgEl?.getBoundingClientRect());
              }}
            >
              <div
                className="s-card__img"
                style={{
                  backgroundColor: service.imageBg || "#ffffff",
                  backgroundImage: `url("${service.image}")`,
                }}
              />
              <span className="s-card__title">{service.title}</span>
              <span className="s-card__sub">{service.short}</span>
              <span className="s-card__meta">{service.number} · {service.category}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Project Brief Drawer (aside.s-drawer) */}
      <div
        className={`s-drawer-backdrop${bagOpen ? " s-drawer-backdrop--open" : ""}`}
        onClick={() => setBagOpen(false)}
        aria-hidden={!bagOpen}
      />
      <aside className={`s-drawer${bagOpen ? " s-drawer--open" : ""}`} aria-label="Project brief shortlist">
        <div className="s-drawer__head">
          <h2>YOUR PROJECT BRIEF</h2>
          <button
            type="button"
            className="s-drawer__close"
            aria-label="Close project brief"
            onClick={() => setBagOpen(false)}
          >
            ×
          </button>
        </div>
        <div className="s-drawer__items">
          {bagItems.length === 0 ? (
            <p className="s-drawer__empty">YOUR BRIEF IS EMPTY</p>
          ) : (
            bagItems.map((item) => (
              <div
                key={item.key}
                className={`s-bag-item${item.isNew ? " s-bag-item--animate" : ""}`}
              >
                <div
                  className="s-bag-item__thumb"
                  style={{
                    backgroundColor: services[item.serviceIdx]?.imageBg || "#ffffff",
                    backgroundImage: `url("${item.image}")`,
                  }}
                />
                <div>
                  <p className="s-bag-item__title">{item.title}</p>
                  <p className="s-bag-item__sub">{item.focus} · {item.tier}</p>
                  <p className="s-bag-item__meta">{item.timeline} · {item.engagement}</p>
                  <div className="s-bag-item__controls">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() =>
                        setBagItems((prev) =>
                          prev
                            .map((row) =>
                              row.key === item.key ? { ...row, qty: row.qty - 1, isNew: false } : row,
                            )
                            .filter((row) => row.qty > 0),
                        )
                      }
                    >
                      −
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        setBagItems((prev) =>
                          prev.map((row) =>
                            row.key === item.key
                              ? { ...row, qty: Math.min(9, row.qty + 1), isNew: false }
                              : row,
                          ),
                        )
                      }
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  type="button"
                  className="s-bag-item__remove"
                  aria-label={`Remove ${item.title}`}
                  onClick={() =>
                    setBagItems((prev) => prev.filter((row) => row.key !== item.key))
                  }
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>
        <div className="s-drawer__foot">
          <div className="s-drawer__subtotal">
            <span>Selected services</span>
            <span>{totalBagCount} {totalBagCount === 1 ? "item" : "items"}</span>
          </div>
          <button
            type="button"
            className="s-checkout-btn"
            disabled={bagItems.length === 0}
            onClick={handleProceedFromBag}
          >
            PROCEED TO ENQUIRY →
          </button>
        </div>
      </aside>

      {/* Search Quick-Jump Modal (Cmd/Ctrl + K) */}
      {searchOpen && (
        <div
          className="s-search-modal"
          role="dialog"
          aria-modal="true"
          aria-label="Search Qyzen services"
          onClick={() => setSearchOpen(false)}
        >
          <div className="s-search-box" onClick={(e) => e.stopPropagation()}>
            <input
              type="search"
              autoFocus
              className="s-search-input"
              placeholder="Jump to a Qyzen service (Web, App, Marketing, Consulting, Skill)…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <div className="s-search-results">
              {filteredSearchServices.map(({ service, idx }) => (
                <button
                  type="button"
                  key={service.number}
                  className="s-search-row"
                  onClick={() => {
                    setSearchOpen(false);
                    setViewMode("gallery");
                    sceneCtrlRef.current?.focusNearestOuterService(idx);
                  }}
                >
                  <strong>{service.title}</strong>
                  <span>{service.number} · {service.category}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
