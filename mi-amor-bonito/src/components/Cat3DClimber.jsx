import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function createFurTexture(baseHex, stripeHex, bellyHex) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);

  // Pelitos finos para sensación realista
  for (let i = 0; i < 1600; i += 1) {
    const x = Math.random() * 256;
    const y = Math.random() * 256;
    const len = 5 + Math.random() * 10;
    ctx.strokeStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(15,23,42,0.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 3, y + len);
    ctx.stroke();
  }

  // Rayas atigradas suaves
  ctx.fillStyle = stripeHex;
  for (let y = 24; y < 236; y += 34) {
    ctx.beginPath();
    ctx.ellipse(128, y, 108, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pecho / vientre más claro
  const grad = ctx.createRadialGradient(128, 175, 10, 128, 175, 85);
  grad.addColorStop(0, bellyHex);
  grad.addColorStop(1, 'rgba(241,245,249,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 90, 256, 166);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Cat3DClimber({
  collarColor = '#8fd3ff',
  climbing = true,
  className = 'w-28 h-28 sm:w-32 sm:h-32',
}) {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 128;
    const height = container.clientHeight || 128;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    camera.position.set(0.55, 0.45, 3.45);
    camera.lookAt(0, 0.05, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    // Iluminación cálida del árbol + luz fría de contorno
    const ambient = new THREE.AmbientLight('#dbeafe', 0.85);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#fff2d6', 1.65);
    keyLight.position.set(2.5, 3.5, 3);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight('#9fd0f0', 0.9);
    rimLight.position.set(-3, 1.5, -2);
    scene.add(rimLight);

    const furTex = createFurTexture('#9aa4b2', 'rgba(65, 74, 88, 0.42)', 'rgba(241, 245, 249, 0.78)');
    const furMat = new THREE.MeshStandardMaterial({
      map: furTex,
      roughness: 0.86,
      metalness: 0.04,
    });
    const pawMat = new THREE.MeshStandardMaterial({
      color: '#eef2f6',
      roughness: 0.85,
    });
    const earInnerMat = new THREE.MeshStandardMaterial({
      color: '#f3b6c6',
      roughness: 0.75,
    });
    const collarMat = new THREE.MeshStandardMaterial({
      color: collarColor,
      roughness: 0.45,
      metalness: 0.1,
    });
    const bellMat = new THREE.MeshStandardMaterial({
      color: '#f6c96e',
      roughness: 0.25,
      metalness: 0.85,
    });
    const eyeMat = new THREE.MeshStandardMaterial({
      color: '#141923',
      roughness: 0.15,
    });
    const noseMat = new THREE.MeshStandardMaterial({
      color: '#ee88a6',
      roughness: 0.5,
    });

    const catRoot = new THREE.Group();
    scene.add(catRoot);

    // Cuerpo arqueado para postura de trepada
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.46, 28, 24), furMat);
    body.scale.set(0.88, 0.82, 1.38);
    body.rotation.x = -0.25;
    catRoot.add(body);

    // Cabeza
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.34, 0.52);
    catRoot.add(headGroup);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 28, 24), furMat);
    head.scale.set(1.06, 0.96, 1.02);
    headGroup.add(head);

    // Hocico suave
    const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), pawMat);
    muzzle.position.set(0, -0.07, 0.31);
    muzzle.scale.set(1.15, 0.82, 0.9);
    headGroup.add(muzzle);

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.06, 4), noseMat);
    nose.position.set(0, -0.02, 0.41);
    nose.rotation.x = Math.PI;
    headGroup.add(nose);

    // Ojos
    const eyeGeo = new THREE.SphereGeometry(0.062, 16, 16);
    const leftEye = new THREE.Mesh(eyeGeo, eyeMat);
    leftEye.position.set(-0.14, 0.06, 0.31);
    const rightEye = new THREE.Mesh(eyeGeo, eyeMat);
    rightEye.position.set(0.14, 0.06, 0.31);
    headGroup.add(leftEye, rightEye);

    // Orejas
    const earGeo = new THREE.ConeGeometry(0.14, 0.3, 16);
    const leftEar = new THREE.Mesh(earGeo, furMat);
    leftEar.position.set(-0.22, 0.36, 0.03);
    leftEar.rotation.z = 0.25;
    const rightEar = new THREE.Mesh(earGeo, furMat);
    rightEar.position.set(0.22, 0.36, 0.03);
    rightEar.rotation.z = -0.25;

    const innerGeo = new THREE.ConeGeometry(0.075, 0.19, 12);
    const leftInner = new THREE.Mesh(innerGeo, earInnerMat);
    leftInner.position.set(0, -0.02, 0.055);
    leftEar.add(leftInner);
    const rightInner = new THREE.Mesh(innerGeo, earInnerMat);
    rightInner.position.set(0, -0.02, 0.055);
    rightEar.add(rightInner);
    headGroup.add(leftEar, rightEar);

    // Collar celeste + cascabel
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.048, 14, 28), collarMat);
    collar.position.set(0, 0.15, 0.36);
    collar.rotation.x = Math.PI / 2 - 0.35;
    catRoot.add(collar);

    const bell = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), bellMat);
    bell.position.set(0, 0.04, 0.63);
    catRoot.add(bell);

    // 4 Patitas articuladas
    const legGeo = new THREE.CapsuleGeometry(0.085, 0.28, 8, 12);
    const makeLeg = (x, y, z) => {
      const pivot = new THREE.Group();
      pivot.position.set(x, y, z);
      const mesh = new THREE.Mesh(legGeo, pawMat);
      mesh.position.y = -0.16;
      pivot.add(mesh);
      catRoot.add(pivot);
      return pivot;
    };

    const frontL = makeLeg(-0.22, -0.05, 0.34);
    const frontR = makeLeg(0.22, -0.05, 0.34);
    const backL = makeLeg(-0.23, -0.08, -0.34);
    const backR = makeLeg(0.23, -0.08, -0.34);

    // Cola articulada
    const tailPivot = new THREE.Group();
    tailPivot.position.set(0, 0.04, -0.56);
    catRoot.add(tailPivot);

    const tailSeg = new THREE.Mesh(new THREE.CapsuleGeometry(0.068, 0.56, 8, 12), furMat);
    tailSeg.position.set(0, 0.26, -0.18);
    tailSeg.rotation.x = 0.55;
    tailPivot.add(tailSeg);

    // Orientación base mirando hacia arriba/afuera para trepar
    catRoot.rotation.x = -0.35;

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (climbing) {
        const stride = Math.sin(t * 5.2) * 0.52;
        frontL.rotation.x = stride;
        frontR.rotation.x = -stride;
        backL.rotation.x = -stride * 0.9;
        backR.rotation.x = stride * 0.9;
        catRoot.position.y = Math.sin(t * 10.4) * 0.03;
      }

      tailPivot.rotation.z = Math.sin(t * 2.6) * 0.35;
      headGroup.rotation.y = Math.sin(t * 1.4) * 0.16;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      renderer.dispose();
      furTex.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [collarColor, climbing]);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}