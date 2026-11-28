import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
export default function PetalScene() {
  const host = useRef();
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
    const scene = new THREE.Scene(),
      camera = new THREE.PerspectiveCamera(45, 1, 0.1, 40);
    camera.position.z = 8;
    const shape = new THREE.Shape();
    shape.moveTo(0, -0.07);
    shape.bezierCurveTo(-0.08, -0.01, -0.06, 0.08, 0, 0.1);
    shape.bezierCurveTo(0.08, 0.06, 0.06, -0.01, 0, -0.07);
    const geometry = new THREE.ShapeGeometry(shape),
      material = new THREE.MeshBasicMaterial({
        color: 0xf7ead0,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
    const petals = Array.from({ length: 32 }, (_, i) => {
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        Math.random() * 12 - 6,
        Math.random() * 8 - 4,
        Math.random() * 4 - 2,
      );
      mesh.rotation.set(
        Math.random() * 3,
        Math.random() * 3,
        Math.random() * 6,
      );
      scene.add(mesh);
      return { mesh, speed: 0.1 + Math.random() * 0.13, phase: i * 0.6 };
    });
    let frame,
      previous = 0,
      active = true;
    function resize() {
      const { width, height } = element.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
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
      petals.forEach(({ mesh, speed, phase }) => {
        mesh.position.y -= speed * delta;
        mesh.position.x += Math.sin(t * 0.0003 + phase) * delta * 0.07;
        mesh.rotation.x += delta * 0.2;
        mesh.rotation.z += delta * 0.13;
        if (mesh.position.y < -4) mesh.position.y = 4;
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
