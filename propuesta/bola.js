/* ═══════════════════════════════════════════════════════════
   LA BOLA DE ESPEJOS · three.js
   Va detrás de la sección "Experiencia", en segundo plano.
   Para que se vea de espejo y no de dibujo, lo que reflejan
   los espejitos es una foto real de un show de CC: de ahí
   salen los colores, las luces y los brillos.
   Se carga tarde y solo en pantallas grandes.
   ═══════════════════════════════════════════════════════════ */
const lienzo = document.getElementById('lienzo3d');
const seccion = document.querySelector('.experiencia');

const sinMovimiento = matchMedia('(prefers-reduced-motion: reduce)').matches;
const pantallaChica = innerWidth < 900;

if (lienzo && seccion && !sinMovimiento && !pantallaChica) {
  const obs = new IntersectionObserver((filas, yo) => {
    if (!filas.some((f) => f.isIntersecting)) return;
    yo.disconnect();
    montar().catch((e) => console.warn('bola 3D: no se pudo montar', e));
  }, { rootMargin: '500px 0px' });
  obs.observe(seccion);
}

async function montar() {
  const THREE = await import('./libs/three.module.js');

  const render = new THREE.WebGLRenderer({ canvas: lienzo, antialias: true, alpha: true });
  render.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  render.toneMapping = THREE.ACESFilmicToneMapping;
  render.toneMappingExposure = 1.25;

  const escena = new THREE.Scene();
  const camara = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camara.position.set(0, 0.45, 7.8);

  /* ── lo que reflejan los espejos: una foto real del show ──
     No es una panorámica, pero para un espejo da igual: lo que
     importa es que los colores y las luces sean de verdad. */
  const pmrem = new THREE.PMREMGenerator(render);
  pmrem.compileEquirectangularShader();
  const entorno = await new Promise((ok, mal) => {
    new THREE.TextureLoader().load('../assets/img/tematicas/espejos/main.jpg', ok, undefined, mal);
  });
  entorno.mapping = THREE.EquirectangularReflectionMapping;
  entorno.colorSpace = THREE.SRGBColorSpace;
  const reflejo = pmrem.fromEquirectangular(entorno).texture;
  escena.environment = reflejo;
  entorno.dispose();
  pmrem.dispose();

  /* ── la bola ──
     Los espejos van en anillos, como la de verdad: por eso se ve
     la retícula al girar y no un puntillismo al azar. */
  const grupo = new THREE.Group();
  grupo.rotation.z = 0.06;        // apenas ladeada: recta se ve de maqueta
  escena.add(grupo);

  const R = 0.95;
  const BANDAS = 30;
  const caras = [];
  for (let b = 0; b < BANDAS; b++) {
    const phi = ((b + 0.5) / BANDAS) * Math.PI;
    const radio = Math.sin(phi) * R;
    const alto = Math.cos(phi) * R;
    const cuantos = Math.max(4, Math.round(Math.sin(phi) * BANDAS * 2));
    for (let i = 0; i < cuantos; i++) {
      const th = (i / cuantos) * Math.PI * 2 + (b % 2) * (Math.PI / cuantos);
      caras.push([Math.cos(th) * radio, alto, Math.sin(th) * radio]);
    }
  }

  const espejo = new THREE.MeshStandardMaterial({
    color: 0xffffff, metalness: 1, roughness: 0.045, envMapIntensity: 2.1,
  });
  const lado = (Math.PI * R) / BANDAS * 0.88;   // el hueco entre espejos es la junta
  const facetas = new THREE.InstancedMesh(
    new THREE.PlaneGeometry(lado, lado), espejo, caras.length,
  );
  const aux = new THREE.Object3D();
  const tinte = new THREE.Color();
  caras.forEach((p, i) => {
    aux.position.set(p[0], p[1], p[2]);
    aux.lookAt(p[0] * 2, p[1] * 2, p[2] * 2);
    /* cada espejito pegado a mano: ninguno queda perfectamente recto */
    aux.rotateZ((Math.random() - 0.5) * 0.06);
    aux.rotateX((Math.random() - 0.5) * 0.05);
    aux.rotateY((Math.random() - 0.5) * 0.05);
    aux.updateMatrix();
    facetas.setMatrixAt(i, aux.matrix);
    /* y ninguno refleja exactamente igual que el de al lado */
    const g = 0.82 + Math.random() * 0.18;
    facetas.setColorAt(i, tinte.setRGB(g, g, g * (0.985 + Math.random() * 0.03)));
  });
  facetas.instanceColor.needsUpdate = true;
  grupo.add(facetas);

  /* el cuerpo de debajo: oscuro, para que las juntas se lean como juntas */
  grupo.add(new THREE.Mesh(
    new THREE.SphereGeometry(R * 0.97, 48, 32),
    new THREE.MeshStandardMaterial({ color: 0x0e0f13, metalness: 0.3, roughness: 0.8 }),
  ));

  /* gancho y cable: sin esto no se lee como una bola colgada */
  const metal = new THREE.MeshStandardMaterial({ color: 0x33353f, metalness: 1, roughness: 0.32 });
  const gancho = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.018, 10, 28), metal);
  gancho.position.y = R + 0.08;
  grupo.add(gancho);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 7, 6), metal);
  cable.position.y = R + 3.5;
  grupo.add(cable);

  /* ── luces: una blanca de frente, una cálida de lado ── */
  escena.add(new THREE.AmbientLight(0xffffff, 0.08));
  const l1 = new THREE.PointLight(0xffffff, 40, 40); l1.position.set(2.8, 2.4, 4.0);
  const l2 = new THREE.PointLight(0xe0bd68, 26, 40); l2.position.set(-3.6, -1.2, 2.4);
  escena.add(l1, l2);

  /* ── los puntos que la bola tira por el salón ── */
  const pinta = document.createElement('canvas');
  pinta.width = pinta.height = 64;
  const cx = pinta.getContext('2d');
  const halo = cx.createRadialGradient(32, 32, 0, 32, 32, 32);
  halo.addColorStop(0, 'rgba(255,255,255,1)');
  halo.addColorStop(0.3, 'rgba(255,255,255,.3)');
  halo.addColorStop(1, 'rgba(255,255,255,0)');
  cx.fillStyle = halo; cx.fillRect(0, 0, 64, 64);

  const CUANTOS = 340;
  const pos = new Float32Array(CUANTOS * 3);
  const col = new Float32Array(CUANTOS * 3);
  const paleta = [new THREE.Color(0xffffff), new THREE.Color(0xe0bd68), new THREE.Color(0x9ec4ff)];
  for (let i = 0; i < CUANTOS; i++) {
    const u = Math.random() * 2 - 1;
    const th = Math.random() * Math.PI * 2;
    const r = 7 + Math.random() * 5;
    const s = Math.sqrt(1 - u * u);
    pos.set([Math.cos(th) * s * r, u * r * 0.7, Math.sin(th) * s * r], i * 3);
    const c = paleta[Math.random() < 0.66 ? 0 : (Math.random() < 0.6 ? 1 : 2)];
    col.set([c.r, c.g, c.b], i * 3);
  }
  const geoPuntos = new THREE.BufferGeometry();
  geoPuntos.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geoPuntos.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const puntos = new THREE.Points(geoPuntos, new THREE.PointsMaterial({
    size: 0.26, map: new THREE.CanvasTexture(pinta), vertexColors: true,
    transparent: true, opacity: 0.7, depthWrite: false,
    blending: THREE.AdditiveBlending, sizeAttenuation: true,
  }));
  escena.add(puntos);

  /* ── medidas: la bola vive a la derecha, el texto a la izquierda ── */
  let desplaz = -1.7;
  const medir = () => {
    const w = seccion.clientWidth, h = seccion.clientHeight;
    render.setSize(w, h, false);
    camara.aspect = w / h;
    camara.updateProjectionMatrix();
    desplaz = camara.aspect > 1.3 ? -1.75 : -0.8;
  };
  medir();
  addEventListener('resize', medir);

  let mx = 0, my = 0, cxm = 0, cym = 0;
  addEventListener('pointermove', (e) => {
    mx = (e.clientX / innerWidth - 0.5) * 2;
    my = (e.clientY / innerHeight - 0.5) * 2;
  }, { passive: true });

  let aLaVista = false;
  new IntersectionObserver((f) => { aLaVista = f[0].isIntersecting; }, { threshold: 0 }).observe(seccion);

  let t0 = performance.now();
  const bucle = (t) => {
    requestAnimationFrame(bucle);
    if (!aLaVista) { t0 = t; return; }
    const dt = Math.min((t - t0) / 1000, 0.05);
    t0 = t;

    const r = seccion.getBoundingClientRect();
    const p = Math.max(0, Math.min(1, 1 - (r.bottom / (innerHeight + r.height))));

    grupo.rotation.y += dt * (0.2 + p * 0.35);
    grupo.position.y = Math.sin(t / 3000) * 0.04;
    puntos.rotation.y -= dt * 0.08;

    cxm += (mx - cxm) * 0.04;
    cym += (my - cym) * 0.04;
    camara.position.x = desplaz + cxm * 0.5;
    camara.position.y = 0.45 - cym * 0.3;
    camara.position.z = 7.8 - p * 0.8;
    camara.lookAt(desplaz, 0.3, 0);

    render.render(escena, camara);
  };
  requestAnimationFrame(bucle);

  lienzo.classList.add('visible');
}
