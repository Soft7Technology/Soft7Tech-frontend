"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SERVICES, ServiceItem } from "@/data/soft7Data";

function createPanelTexture(svc: ServiceItem, index: number): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 800;
  canvas.height = 760;
  const ctx = canvas.getContext("2d")!;

  // Clean minimalist light surface with subtle emerald border
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Top emerald accent bar
  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, "#059669");
  grad.addColorStop(1, "#34d399");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, 14);

  // Subtle frame border
  ctx.strokeStyle = "#d1fae5";
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, canvas.width - 6, canvas.height - 6);

  // Index label
  ctx.fillStyle = "#059669";
  ctx.font = "700 26px monospace";
  ctx.fillText(`0${index + 1} / 0${SERVICES.length}`, 52, 84);

  // Key metric pill top-right
  const metric = svc.metrics[0];
  if (metric) {
    ctx.fillStyle = "#ecfdf5";
    ctx.beginPath();
    ctx.roundRect(canvas.width - 270, 48, 218, 52, 26);
    ctx.fill();
    ctx.fillStyle = "#064e3b";
    ctx.font = "700 22px monospace";
    ctx.textAlign = "center";
    ctx.fillText(`${metric.value} ${metric.label}`, canvas.width - 161, 82);
    ctx.textAlign = "left";
  }

  // Service Title
  ctx.fillStyle = "#0f172a";
  const isLongTitle = svc.title.length > 26;
  ctx.font = isLongTitle ? "800 46px sans-serif" : "800 54px sans-serif";
  const titleLineHeight = isLongTitle ? 54 : 64;
  const words = svc.title.split(" ");
  let line = "";
  let y = 185;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > 690) {
      ctx.fillText(line, 52, y);
      line = word;
      y += titleLineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, 52, y);

  // Tagline
  ctx.fillStyle = "#475569";
  ctx.font = "400 28px sans-serif";
  const tagWords = svc.tagline.split(" ");
  let tLine = "";
  let ty = y + 60;
  for (const w of tagWords) {
    const test = tLine ? `${tLine} ${w}` : w;
    if (ctx.measureText(test).width > 690) {
      ctx.fillText(tLine, 52, ty);
      tLine = w;
      ty += 40;
    } else {
      tLine = test;
    }
  }
  if (tLine) ctx.fillText(tLine, 52, ty);

  // Top 2 features inside the 3D panel
  let fy = ty + 64;
  ctx.font = "500 23px sans-serif";
  for (const feat of svc.features.slice(0, 2)) {
    ctx.fillStyle = "#10b981";
    ctx.beginPath();
    ctx.arc(62, fy - 7, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1e293b";
    ctx.fillText(feat, 84, fy);
    fy += 42;
  }

  // Bottom CTA line
  ctx.fillStyle = "#059669";
  ctx.font = "700 25px sans-serif";
  ctx.fillText(`Explore ${svc.shortTitle} →`, 52, canvas.height - 54);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export default function ThreeCylinderServices() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasWrapRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const targetAngleRef = useRef(0);

  const stepAngle = (Math.PI * 2) / SERVICES.length;

  const selectService = (idx: number) => {
    const normalized = ((idx % SERVICES.length) + SERVICES.length) % SERVICES.length;
    setActiveIndex(normalized);
    targetAngleRef.current = -normalized * stepAngle;
  };

  useEffect(() => {
    const container = canvasWrapRef.current;
    const section = sectionRef.current;
    if (!container || !section) return;

    const width = container.clientWidth || 1080;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 100);
    camera.position.set(0, 0.12, 7.15);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const cylinderGroup = new THREE.Group();
    cylinderGroup.rotation.x = 0.04;
    scene.add(cylinderGroup);

    const radius = 4.35;
    const panelWidth = 2.85;
    const panelHeight = 2.75;
    const arcTheta = panelWidth / radius;

    const meshes: THREE.Mesh[] = [];
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    SERVICES.forEach((svc, i) => {
      // Curved cylinder segment facing outward
      const geo = new THREE.CylinderGeometry(
        radius,
        radius,
        panelHeight,
        24,
        1,
        true,
        -arcTheta / 2,
        arcTheta
      );
      const tex = createPanelTexture(svc, i);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.y = i * stepAngle;
      mesh.userData = { index: i };

      cylinderGroup.add(mesh);
      meshes.push(mesh);
      geometries.push(geo);
      materials.push(mat);
      textures.push(tex);
    });

    // Subtle emerald wireframe ring top & bottom of cylinder
    const ringGeo = new THREE.TorusGeometry(radius, 0.012, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.28,
    });
    const topRing = new THREE.Mesh(ringGeo, ringMat);
    topRing.rotation.x = Math.PI / 2;
    topRing.position.y = panelHeight / 2 + 0.08;
    cylinderGroup.add(topRing);

    const botRing = new THREE.Mesh(ringGeo, ringMat);
    botRing.rotation.x = Math.PI / 2;
    botRing.position.y = -panelHeight / 2 - 0.08;
    cylinderGroup.add(botRing);

    // Scroll-driven cylinder rotation
    let scrollDriven = false;
    const onScroll = () => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top < vh && rect.bottom > 0) {
        const progress = Math.min(
          1,
          Math.max(0, (vh - rect.top) / (vh + rect.height))
        );
        if (scrollDriven) {
          const idx = Math.round(progress * (SERVICES.length - 1));
          targetAngleRef.current = -progress * Math.PI * 1.4;
          setActiveIndex(((idx % SERVICES.length) + SERVICES.length) % SERVICES.length);
        }
      }
      scrollDriven = true;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    // Drag & Click interaction
    let isDragging = false;
    let startX = 0;
    let dragDistance = 0;

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      startX = e.clientX;
      dragDistance = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - startX;
      startX = e.clientX;
      dragDistance += Math.abs(dx);
      targetAngleRef.current += dx * 0.0055;
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!isDragging) return;
      isDragging = false;

      if (dragDistance < 6) {
        const rect = renderer.domElement.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(meshes);
        if (hits.length > 0) {
          const hitIdx = hits[0].object.userData.index as number;
          selectService(hitIdx);
        }
      } else {
        const snapped = Math.round(-targetAngleRef.current / stepAngle);
        selectService(snapped);
      }
    };

    const dom = renderer.domElement;
    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let animId = 0;
    let currentAngle = 0;
    const animate = () => {
      animId = requestAnimationFrame(animate);
      currentAngle += (targetAngleRef.current - currentAngle) * 0.09;
      cylinderGroup.rotation.y = currentAngle;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("scroll", onScroll);
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("resize", onResize);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      ringGeo.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const active = SERVICES[activeIndex];

  return (
    <div ref={sectionRef} className="space-y-6">
      {/* Quick-Select 9 Capabilities Strip */}
      <div className="flex flex-wrap gap-2">
        {SERVICES.map((svc, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={svc.slug}
              type="button"
              onClick={() => selectService(idx)}
              className={`px-3.5 py-2 rounded-full text-xs font-medium transition-all inline-flex items-center gap-2 border ${
                isActive
                  ? "bg-slate-900 text-white border-slate-900 shadow-xs"
                  : "bg-white text-slate-600 border-slate-200 hover:border-emerald-400 hover:text-slate-900"
              }`}
            >
              <span
                className={`font-mono text-[11px] font-semibold ${
                  isActive ? "text-emerald-400" : "text-emerald-600"
                }`}
              >
                0{idx + 1}
              </span>
              <span>{svc.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* 3D Three.js Cylinder Canvas */}
      <div className="relative rounded-3xl bg-gradient-to-b from-emerald-50/50 via-[#F8FAF9] to-white border border-slate-200/70 overflow-hidden">
        <div
          ref={canvasWrapRef}
          className="w-full h-[460px] sm:h-[540px] lg:h-[580px] cursor-grab active:cursor-grabbing"
          aria-label="Interactive Three.js 3D Services Cylinder"
        />

        {/* Overlay Controls */}
        <div className="flex items-center justify-between px-6 pb-5 pt-1">
          <span className="font-mono text-xs text-slate-400">
            Scroll or drag cylinder · 0{activeIndex + 1} / 0{SERVICES.length}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => selectService(activeIndex - 1)}
              className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-emerald-500 text-slate-700 flex items-center justify-center transition-colors"
              aria-label="Previous service"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => selectService(activeIndex + 1)}
              className="w-9 h-9 rounded-full bg-white border border-slate-200 hover:border-emerald-500 text-slate-700 flex items-center justify-center transition-colors"
              aria-label="Next service"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Active Service Editorial Footer Bar */}
      <div className="grid md:grid-cols-12 gap-6 items-center pt-2">
        <div className="md:col-span-7 space-y-1.5">
          <div className="font-mono text-xs font-semibold text-emerald-600 uppercase">
            0{activeIndex + 1} · {active.shortTitle}
          </div>
          <h3 className="font-display text-2xl font-bold text-slate-900">
            {active.title}
          </h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {active.description}
          </p>
        </div>

        <div className="md:col-span-5 flex flex-wrap md:justify-end items-center gap-4">
          <Link
            href={`/services/${active.slug}`}
            className="px-6 py-3 bg-slate-900 hover:bg-emerald-700 text-white font-display font-semibold text-sm rounded-full inline-flex items-center gap-2 transition-colors"
          >
            Explore {active.shortTitle} <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/services"
            className="text-sm font-semibold text-slate-600 hover:text-slate-900"
          >
            View all {SERVICES.length} →
          </Link>
        </div>
      </div>
    </div>
  );
}
