import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const readThemeColor = (name, fallback) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;

/**
 * Lightweight, monochrome 3D Three.js accent widget for the Home hero.
 * Supports "cube" (top-left) and "orbital" (bottom-right) variants with WebGL cleanup and fallback.
 */
const HeroThreeWidget = ({ variant = 'cube', label = '</>' }) => {
  const mountRef = useRef(null);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let renderer = null;
    let scene = null;
    let camera = null;
    let animationFrameId = null;
    const geometries = [];
    const materials = [];

    try {
      const edgeColor = readThemeColor('--color-widget-edge', '#d4d4d8');
      const edgeStrongColor = readThemeColor('--color-widget-edge-strong', '#e4e4e7');
      const edgeMutedColor = readThemeColor('--color-widget-edge-muted', '#71717a');
      const width = container.clientWidth || 136;
      const height = container.clientHeight || 136;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.z = 4.2;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);

      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      const group = new THREE.Group();
      scene.add(group);

      if (variant === 'cube') {
        const boxGeo = new THREE.BoxGeometry(1.45, 1.45, 1.45);
        const edgesGeo = new THREE.EdgesGeometry(boxGeo);
        const innerGeo = new THREE.BoxGeometry(0.78, 0.78, 0.78);
        const innerEdgesGeo = new THREE.EdgesGeometry(innerGeo);
        geometries.push(boxGeo, edgesGeo, innerGeo, innerEdgesGeo);

        const outerMat = new THREE.LineBasicMaterial({
          color: edgeColor,
          transparent: true,
          opacity: 0.75,
        });
        const innerMat = new THREE.LineBasicMaterial({
          color: edgeMutedColor,
          transparent: true,
          opacity: 0.55,
        });
        materials.push(outerMat, innerMat);

        const outerCube = new THREE.LineSegments(edgesGeo, outerMat);
        const innerCube = new THREE.LineSegments(innerEdgesGeo, innerMat);

        group.add(outerCube);
        group.add(innerCube);
        group.rotation.set(0.55, 0.75, 0);

        const animate = () => {
          const speed = isHoveredRef.current ? 0.014 : 0.005;
          if (!prefersReducedMotion) {
            outerCube.rotation.y += speed;
            outerCube.rotation.x += speed * 0.6;
            innerCube.rotation.y -= speed * 1.4;
            innerCube.rotation.z += speed * 0.8;
            group.position.y = Math.sin(Date.now() * 0.0014) * 0.08;
          }
          renderer.render(scene, camera);
          if (!prefersReducedMotion) {
            animationFrameId = window.requestAnimationFrame(animate);
          }
        };

        animate();
      } else {
        const octaGeo = new THREE.OctahedronGeometry(1.05, 0);
        const octaEdges = new THREE.EdgesGeometry(octaGeo);
        const ringGeo = new THREE.TorusGeometry(1.48, 0.018, 12, 64);
        geometries.push(octaGeo, octaEdges, ringGeo);

        const octaMat = new THREE.LineBasicMaterial({
          color: edgeStrongColor,
          transparent: true,
          opacity: 0.78,
        });
        const ringMat = new THREE.MeshBasicMaterial({
          color: edgeMutedColor,
          transparent: true,
          opacity: 0.5,
        });
        materials.push(octaMat, ringMat);

        const octaMesh = new THREE.LineSegments(octaEdges, octaMat);
        const ringMesh = new THREE.Mesh(ringGeo, ringMat);
        ringMesh.rotation.x = Math.PI / 2.6;
        ringMesh.rotation.y = 0.35;

        group.add(octaMesh);
        group.add(ringMesh);
        group.rotation.set(0.35, 0.4, 0);

        const animate = () => {
          const speed = isHoveredRef.current ? 0.015 : 0.0055;
          if (!prefersReducedMotion) {
            octaMesh.rotation.y += speed;
            octaMesh.rotation.x += speed * 0.45;
            ringMesh.rotation.z -= speed * 0.9;
            group.position.y = Math.cos(Date.now() * 0.0013) * 0.08;
          }
          renderer.render(scene, camera);
          if (!prefersReducedMotion) {
            animationFrameId = window.requestAnimationFrame(animate);
          }
        };

        animate();
      }
    } catch {
      container.textContent = label;
    }

    return () => {
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
      geometries.forEach((geo) => geo.dispose());
      materials.forEach((mat) => mat.dispose());
      if (renderer) {
        renderer.dispose();
        if (renderer.domElement && renderer.domElement.parentNode === container) {
          container.removeChild(renderer.domElement);
        }
      }
    };
  }, [variant, label]);

  return (
    <div
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
      }}
      className="group flex flex-col items-center gap-1 rounded-2xl border border-white/[0.08] bg-widget/80 px-2.5 py-2 backdrop-blur-sm transition-colors duration-300 hover:border-white/25"
    >
      <div
        ref={mountRef}
        aria-hidden="true"
        className="flex h-[88px] w-[88px] items-center justify-center font-mono text-xs text-gray-500 xl:h-[104px] xl:w-[104px]"
      />
      <span className="font-mono text-[9px] font-medium tracking-[0.18em] text-gray-400 uppercase transition-colors group-hover:text-gray-200 xl:text-[10px]">
        {label}
      </span>
    </div>
  );
};

export default HeroThreeWidget;
