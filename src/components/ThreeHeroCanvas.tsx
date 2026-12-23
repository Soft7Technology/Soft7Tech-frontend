"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * Dimensional light mint-green Hero backdrop with an abstract 3D connected-node
 * orbital structure (translucent glass rings, glowing emerald nodes, and soft depth).
 */
export default function ThreeHeroCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 720;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    // Soft studio lighting for translucent mint-green depth
    const ambient = new THREE.AmbientLight(0xffffff, 1.25);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xd1fae5, 1.8);
    keyLight.position.set(4, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x10b981, 2.2, 18);
    rimLight.position.set(-4, -2, 3);
    scene.add(rimLight);

    // Abstract 3D Connected Technology Sculpture
    const sculpture = new THREE.Group();
    sculpture.position.set(0, 0.1, -0.6);
    scene.add(sculpture);

    const ringMat1 = new THREE.MeshPhysicalMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.22,
      roughness: 0.18,
      metalness: 0.05,
      clearcoat: 0.8,
    });

    const ringMat2 = new THREE.MeshPhysicalMaterial({
      color: 0x059669,
      transparent: true,
      opacity: 0.16,
      roughness: 0.25,
      metalness: 0.08,
    });

    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x34d399,
      transparent: true,
      opacity: 0.28,
      roughness: 0.12,
      metalness: 0.1,
    });

    const ring1Geo = new THREE.TorusGeometry(2.35, 0.032, 24, 120);
    const ring1 = new THREE.Mesh(ring1Geo, ringMat1);
    ring1.rotation.set(0.55, 0.25, 0);
    sculpture.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(1.78, 0.024, 24, 100);
    const ring2 = new THREE.Mesh(ring2Geo, ringMat2);
    ring2.rotation.set(-0.65, 0.45, 0.3);
    sculpture.add(ring2);

    const ring3Geo = new THREE.TorusGeometry(2.95, 0.016, 16, 120);
    const ring3 = new THREE.Mesh(ring3Geo, ringMat2);
    ring3.rotation.set(0.2, -0.5, 0.6);
    sculpture.add(ring3);

    const coreGeo = new THREE.IcosahedronGeometry(0.62, 1);
    const core = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(core);

    const coreWireGeo = new THREE.IcosahedronGeometry(0.64, 1);
    const coreWireMat = new THREE.MeshBasicMaterial({
      color: 0x059669,
      wireframe: true,
      transparent: true,
      opacity: 0.22,
    });
    const coreWire = new THREE.Mesh(coreWireGeo, coreWireMat);
    sculpture.add(coreWire);

    // Orbiting technology nodes + connecting filaments
    const nodePositions: THREE.Vector3[] = [
      new THREE.Vector3(2.15, 0.85, 0.4),
      new THREE.Vector3(-2.1, -0.75, 0.5),
      new THREE.Vector3(1.15, -1.65, -0.3),
      new THREE.Vector3(-1.35, 1.55, -0.4),
      new THREE.Vector3(0.15, 2.25, 0.25),
      new THREE.Vector3(-0.25, -2.15, 0.3),
    ];

    const nodeGeo = new THREE.SphereGeometry(0.085, 20, 20);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x059669,
      emissive: 0x10b981,
      emissiveIntensity: 0.45,
      roughness: 0.2,
    });

    const nodeMeshes: THREE.Mesh[] = [];
    for (const pos of nodePositions) {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      m.position.copy(pos);
      sculpture.add(m);
      nodeMeshes.push(m);
    }

    // Subtle connection lines from nodes to core & neighbors
    const linePoints: THREE.Vector3[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      linePoints.push(new THREE.Vector3(0, 0, 0), nodePositions[i]);
      const next = nodePositions[(i + 1) % nodePositions.length];
      linePoints.push(nodePositions[i], next);
    }
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePoints);
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x059669,
      transparent: true,
      opacity: 0.22,
    });
    const lines = new THREE.LineSegments(lineGeo, lineMat);
    sculpture.add(lines);

    let targetMouseX = 0;
    let targetMouseY = 0;
    const handlePointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();

      sculpture.rotation.y += (targetMouseX * 0.22 + t * 0.08 - sculpture.rotation.y) * 0.04;
      sculpture.rotation.x += (-targetMouseY * 0.14 - sculpture.rotation.x) * 0.04;

      if (!prefersReducedMotion) {
        ring1.rotation.z = t * 0.09;
        ring2.rotation.z = -t * 0.11;
        ring3.rotation.y = t * 0.06;
        core.rotation.y = t * 0.18;
        coreWire.rotation.y = t * 0.18;
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      ring1Geo.dispose();
      ring2Geo.dispose();
      ring3Geo.dispose();
      coreGeo.dispose();
      coreWireGeo.dispose();
      nodeGeo.dispose();
      lineGeo.dispose();
      ringMat1.dispose();
      ringMat2.dispose();
      coreMat.dispose();
      coreWireMat.dispose();
      nodeMat.dispose();
      lineMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
}
