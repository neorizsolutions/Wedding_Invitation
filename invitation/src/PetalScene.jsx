import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function PetalScene({ flourish = false }) {
  const host = useRef();
  const flourishUntil = useRef(0);

  useEffect(() => {
    if (flourish) {
      flourishUntil.current = performance.now() + 1800;
    }
  }, [flourish]);

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'low-power',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    renderer.setClearColor(0, 0);
    element.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 40);
    camera.position.z = 8;

    const halfHeight = 8 * Math.tan((45 * Math.PI) / 360);
    let halfWidth = halfHeight;

    const shape = new THREE.Shape();
    shape.moveTo(0, -0.055);
    shape.bezierCurveTo(-0.06, -0.01, -0.045, 0.065, 0, 0.08);
    shape.bezierCurveTo(0.06, 0.05, 0.045, -0.01, 0, -0.055);

    const geometry = new THREE.ShapeGeometry(shape);
    const material = new THREE.MeshBasicMaterial({
      color: 0xf7ead0,
      transparent: true,
      opacity: 0.34,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    // Keep petals along outer margins so central faces and hero copy remain unobstructed.
    const petals = Array.from({ length: 24 }, (_, i) => {
      const mesh = new THREE.Mesh(geometry, material);
      const side = i % 2 === 0 ? -1 : 1;
      const edgeFraction = side * (0.58 + Math.random() * 0.36);
      mesh.position.set(
        edgeFraction * halfWidth,
        Math.random() * (halfHeight * 2) - halfHeight,
        Math.random() * 3 - 1.5,
      );
      mesh.rotation.set(
        Math.random() * 3,
        Math.random() * 3,
        Math.random() * 6,
      );
      scene.add(mesh);
      return {
        mesh,
        edgeFraction,
        speed: 0.08 + Math.random() * 0.1,
        phase: i * 0.7,
      };
    });

    let frame;
    let previous = 0;
    let active = true;

    function resize() {
      const { width, height } = element.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      halfWidth = halfHeight * camera.aspect;
      petals.forEach((p) => {
        p.mesh.position.x = p.edgeFraction * halfWidth;
      });
    }

    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(element);

    const visibility = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting;
    });
    visibility.observe(element);

    function render(t) {
      frame = requestAnimationFrame(render);
      const delta = Math.min((t - previous) / 1000, 0.05);
      previous = t;
      if (!active || document.hidden) return;

      const isFlourish = t < flourishUntil.current;
      const speedMultiplier = isFlourish ? 2.4 : 1;
      material.opacity = isFlourish ? 0.5 : 0.32;

      petals.forEach((p) => {
        p.mesh.position.y -= p.speed * speedMultiplier * delta;
        p.mesh.position.x =
          p.edgeFraction * halfWidth +
          Math.sin(t * 0.0004 + p.phase) * (isFlourish ? 0.2 : 0.12);
        p.mesh.rotation.x += delta * 0.18 * speedMultiplier;
        p.mesh.rotation.z += delta * 0.12 * speedMultiplier;
        if (p.mesh.position.y < -halfHeight - 0.3) {
          p.mesh.position.y = halfHeight + 0.3;
        }
      });
      renderer.render(scene, camera);
    }

    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="three-petals" aria-hidden="true" />;
}
