import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export type SantriPose = 'idle' | 'pointing' | 'greeting' | 'speaking';

interface Santri3DCanvasProps {
  isSpeaking: boolean;
  focusedTopicId: number | null;
  mouthOpenRef: React.MutableRefObject<number>;
  gestureTrigger: number;
  compact?: boolean;
  heightClass?: string;
  transparent?: boolean;
  defaultPointing?: boolean;
  onCharacterClick?: () => void;
}

const _bgColor = new THREE.Color('#FAF7F0');

export function Santri3DCanvas({
  isSpeaking,
  focusedTopicId,
  mouthOpenRef,
  gestureTrigger,
  compact = false,
  heightClass,
  transparent = false,
  defaultPointing = false,
  onCharacterClick
}: Santri3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [contextLost, setContextLost] = useState(false);

  // Store reactive props in refs so the WebGL scene is initialized once and never rebuilt
  const isSpeakingRef = useRef(isSpeaking);
  isSpeakingRef.current = isSpeaking;

  const focusedTopicRef = useRef(focusedTopicId);
  focusedTopicRef.current = focusedTopicId;

  const waveTimeRef = useRef(0);
  const selectPulseRef = useRef(0);
  const lastFocusedRef = useRef<number | null>(focusedTopicId);
  const lastTriggerRef = useRef(gestureTrigger);

  useEffect(() => {
    if (focusedTopicId !== lastFocusedRef.current) {
      lastFocusedRef.current = focusedTopicId;
      if (focusedTopicId !== null) {
        selectPulseRef.current = 2.4;
      }
    }
  }, [focusedTopicId]);

  useEffect(() => {
    if (gestureTrigger !== lastTriggerRef.current) {
      lastTriggerRef.current = gestureTrigger;
      waveTimeRef.current = 1.8;
      selectPulseRef.current = 2.4;
    }
  }, [gestureTrigger]);

  const onClickRef = useRef(onCharacterClick);
  onClickRef.current = onCharacterClick;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // 1. Software WebGL detection
    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas').getContext('webgl2');
        if (!probe) return true;
        const ext = probe.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
        const gpu = String(probe.getParameter(param));
        probe.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    const width = container.clientWidth || 320;
    const height = container.clientHeight || 340;

    // 2. Scene & Camera
    const scene = new THREE.Scene();
    if (!transparent) {
      scene.background = _bgColor;
      scene.fog = new THREE.Fog('#FAF7F0', 6, 14);
    }

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 30);
    camera.position.set(0.18, 1.38, 3.35);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: transparent,
      powerPreference: 'high-performance'
    });
    if (transparent) {
      renderer.setClearColor(0x000000, 0);
    }
    renderer.setSize(width, height);
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    const handleContextRestored = () => {
      setContextLost(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // 4. Studio Environment Map
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    // 5. Three-Point Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xf2f7ff, 0xded3be, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e0, 1.65);
    keyLight.position.set(2.4, 3.8, 2.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 10;
    keyLight.shadow.camera.left = -1.6;
    keyLight.shadow.camera.right = 1.6;
    keyLight.shadow.camera.top = 2.4;
    keyLight.shadow.camera.bottom = -0.4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbbe8e4, 0.75);
    rimLight.position.set(-2.2, 2.5, -2.2);
    scene.add(rimLight);

    // 6. Controls (gentle rotation inspection)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.05, 0);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI / 2.6;
    controls.maxPolarAngle = Math.PI / 1.95;
    controls.minAzimuthAngle = -Math.PI / 3;
    controls.maxAzimuthAngle = Math.PI / 3;
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.update();

    // Track geometries & materials for clean disposal
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    const regGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const regMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Procedural subtle woven texture for Peci & Koko
    const createWovenCanvasTexture = (baseHex: string, stripeHex: string) => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      if (ctx) {
        ctx.fillStyle = baseHex;
        ctx.fillRect(0, 0, 128, 128);
        ctx.fillStyle = stripeHex;
        for (let y = 0; y < 128; y += 4) {
          ctx.fillRect(0, y, 128, 1);
        }
        for (let x = 0; x < 128; x += 6) {
          ctx.fillRect(x, 0, 1, 128);
        }
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(3, 3);
      tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
      textures.push(tex);
      return tex;
    };

    // Soft radial shadow disc texture
    const createContactShadowTex = () => {
      const c = document.createElement('canvas');
      c.width = 128;
      c.height = 128;
      const ctx = c.getContext('2d');
      if (ctx) {
        const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
        grad.addColorStop(0, 'rgba(20, 34, 52, 0.34)');
        grad.addColorStop(0.55, 'rgba(20, 34, 52, 0.12)');
        grad.addColorStop(1, 'rgba(20, 34, 52, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 128, 128);
      }
      const tex = new THREE.CanvasTexture(c);
      textures.push(tex);
      return tex;
    };

    // Ground Pedestal & Contact Shadow
    if (!transparent) {
      const stageDisc = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.68, 0.74, 0.05, 48)),
        regMat(
          new THREE.MeshStandardMaterial({
            color: 0xece4d2,
            roughness: 0.85,
            metalness: 0.02
          })
        )
      );
      stageDisc.position.y = -0.025;
      stageDisc.receiveShadow = true;
      scene.add(stageDisc);

      const stageRim = new THREE.Mesh(
        regGeo(new THREE.TorusGeometry(0.7, 0.012, 16, 64)),
        regMat(
          new THREE.MeshStandardMaterial({
            color: 0x0d7a72,
            roughness: 0.35,
            metalness: 0.4
          })
        )
      );
      stageRim.rotation.x = Math.PI / 2;
      stageRim.position.y = 0.004;
      scene.add(stageRim);
    }

    const shadowPlane = new THREE.Mesh(
      regGeo(new THREE.PlaneGeometry(1.15, 1.15)),
      regMat(
        new THREE.MeshBasicMaterial({
          map: createContactShadowTex(),
          transparent: true,
          depthWrite: false
        })
      )
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.012;
    scene.add(shadowPlane);

    // 7. Materials for the 3D Santri Character
    const skinMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0xeab896,
        roughness: 0.56,
        metalness: 0.02
      })
    );
    const kokoMat = regMat(
      new THREE.MeshStandardMaterial({
        map: createWovenCanvasTexture('#C7BFA7', 'rgba(154, 146, 126, 0.25)'),
        roughness: 0.76,
        metalness: 0.04
      })
    );
    const kokoTrimMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x9d957e,
        roughness: 0.68,
        metalness: 0.05
      })
    );
    const buttonMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0xf4efe6,
        roughness: 0.25,
        metalness: 0.15
      })
    );
    const peciMat = regMat(
      new THREE.MeshStandardMaterial({
        map: createWovenCanvasTexture('#24272D', 'rgba(55, 60, 68, 0.35)'),
        roughness: 0.82,
        metalness: 0.06
      })
    );
    const hairMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x261d17,
        roughness: 0.85
      })
    );
    const pantsMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x292d34,
        roughness: 0.8,
        metalness: 0.04
      })
    );
    const shoeMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x454952,
        roughness: 0.55,
        metalness: 0.08
      })
    );
    const soleMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0xf0ebe1,
        roughness: 0.7
      })
    );
    const scleraMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.2
      })
    );
    const irisMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x4a2f1d,
        roughness: 0.18
      })
    );
    const pupilMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x111111,
        roughness: 0.1
      })
    );
    const mouthCavityMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0x5c2020,
        roughness: 0.8
      })
    );
    const lipMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0xc97b68,
        roughness: 0.5
      })
    );
    const blushMat = regMat(
      new THREE.MeshStandardMaterial({
        color: 0xe69482,
        roughness: 0.7,
        transparent: true,
        opacity: 0.38
      })
    );

    // 8. Build Articulated 3D Santri Group (Bottom-center pivot at y = 0)
    const characterRoot = new THREE.Group();
    scene.add(characterRoot);

    // Legs & Sneakers
    const buildLeg = (xOffset: number) => {
      const legGroup = new THREE.Group();
      legGroup.position.set(xOffset, 0, 0);

      const pantLeg = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.115, 0.095, 0.56, 20)),
        pantsMat
      );
      pantLeg.position.y = 0.36;
      pantLeg.castShadow = true;
      legGroup.add(pantLeg);

      const cuff = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.103, 0.103, 0.045, 20)),
        pantsMat
      );
      cuff.position.y = 0.1;
      legGroup.add(cuff);

      // Shoe body
      const shoe = new THREE.Mesh(
        regGeo(new THREE.CapsuleGeometry(0.075, 0.11, 8, 16)),
        shoeMat
      );
      shoe.rotation.x = Math.PI / 2;
      shoe.scale.set(1.05, 1, 0.78);
      shoe.position.set(0, 0.068, 0.04);
      shoe.castShadow = true;
      legGroup.add(shoe);

      // Shoe sole
      const sole = new THREE.Mesh(
        regGeo(new THREE.CapsuleGeometry(0.078, 0.115, 6, 16)),
        soleMat
      );
      sole.rotation.x = Math.PI / 2;
      sole.scale.set(1.06, 1, 0.32);
      sole.position.set(0, 0.025, 0.04);
      legGroup.add(sole);

      return legGroup;
    };

    characterRoot.add(buildLeg(-0.145));
    characterRoot.add(buildLeg(0.145));

    // Upper Body Pivot (for breathing & torso leans)
    const upperBody = new THREE.Group();
    upperBody.position.y = 0.62;
    characterRoot.add(upperBody);

    // Baju Koko Torso
    const torso = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.245, 0.275, 0.62, 28)),
      kokoMat
    );
    torso.position.y = 0.31;
    torso.scale.set(1.05, 1, 0.78);
    torso.castShadow = true;
    upperBody.add(torso);

    // Rounded Lower Shirt Hem
    const shirtHem = new THREE.Mesh(
      regGeo(new THREE.SphereGeometry(0.272, 24, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5)),
      kokoMat
    );
    shirtHem.position.y = 0.02;
    shirtHem.scale.set(1.05, 0.36, 0.78);
    upperBody.add(shirtHem);

    // Rounded Shoulders Cap
    const shoulderCap = new THREE.Mesh(
      regGeo(new THREE.SphereGeometry(0.245, 24, 16, 0, Math.PI * 2, 0, Math.PI * 0.5)),
      kokoMat
    );
    shoulderCap.position.y = 0.61;
    shoulderCap.scale.set(1.05, 0.42, 0.78);
    upperBody.add(shoulderCap);

    // Mandarin Collar
    const collar = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.115, 0.125, 0.075, 24)),
      kokoTrimMat
    );
    collar.position.y = 0.68;
    upperBody.add(collar);

    // Front Placket & Buttons
    const placket = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.055, 0.22, 0.025)),
      kokoTrimMat
    );
    placket.position.set(0, 0.54, 0.195);
    upperBody.add(placket);

    for (let i = 0; i < 2; i++) {
      const btn = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.012, 12, 12)), buttonMat);
      btn.position.set(0, 0.6 - i * 0.07, 0.21);
      upperBody.add(btn);
    }

    // Chest Pocket
    const pocket = new THREE.Mesh(
      regGeo(new THREE.BoxGeometry(0.085, 0.09, 0.018)),
      kokoTrimMat
    );
    pocket.position.set(0.125, 0.51, 0.185);
    upperBody.add(pocket);

    // Neck
    const neck = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.082, 0.095, 0.12, 20)),
      skinMat
    );
    neck.position.y = 0.73;
    upperBody.add(neck);

    // Head Group (for nodding, turning toward menu cards, and speaking)
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 0.88, 0);
    upperBody.add(headGroup);

    const headMesh = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.255, 32, 28)), skinMat);
    headMesh.scale.set(0.98, 1.04, 0.96);
    headMesh.position.y = 0.13;
    headMesh.castShadow = true;
    headGroup.add(headMesh);

    // Hair Back & Sideburns under Peci
    const hairBack = new THREE.Mesh(
      regGeo(new THREE.SphereGeometry(0.258, 24, 20, 0, Math.PI * 2, 0, Math.PI * 0.6)),
      hairMat
    );
    hairBack.position.set(0, 0.14, -0.025);
    hairBack.rotation.x = -0.35;
    headGroup.add(hairBack);

    // Ears
    [-1, 1].forEach((side) => {
      const ear = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.052, 16, 16)), skinMat);
      ear.scale.set(0.55, 1.1, 0.75);
      ear.position.set(side * 0.25, 0.12, -0.01);
      headGroup.add(ear);
    });

    // Black Peci / Songkok
    const peciBody = new THREE.Mesh(
      regGeo(new THREE.CylinderGeometry(0.228, 0.242, 0.185, 32)),
      peciMat
    );
    peciBody.position.set(0, 0.345, -0.008);
    peciBody.rotation.x = -0.08;
    peciBody.castShadow = true;
    headGroup.add(peciBody);

    const peciTop = new THREE.Mesh(
      regGeo(new THREE.SphereGeometry(0.228, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.5)),
      peciMat
    );
    peciTop.scale.set(1, 0.26, 1);
    peciTop.position.set(0, 0.432, -0.015);
    peciTop.rotation.x = -0.08;
    headGroup.add(peciTop);

    // Eyes & Eyelids (for natural blinking)
    const leftEyelid = new THREE.Mesh(
      regGeo(new THREE.SphereGeometry(0.044, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52)),
      skinMat
    );
    const rightEyelid = new THREE.Mesh(
      regGeo(new THREE.SphereGeometry(0.044, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52)),
      skinMat
    );

    const buildEye = (xPos: number, eyelid: THREE.Mesh) => {
      const eyeGroup = new THREE.Group();
      eyeGroup.position.set(xPos, 0.155, 0.215);

      const sclera = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.041, 18, 18)), scleraMat);
      sclera.scale.set(1, 1.12, 0.6);
      eyeGroup.add(sclera);

      const iris = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.025, 16, 16)), irisMat);
      iris.position.z = 0.018;
      iris.scale.set(1, 1.05, 0.5);
      eyeGroup.add(iris);

      const pupil = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.014, 14, 14)), pupilMat);
      pupil.position.z = 0.025;
      pupil.scale.set(1, 1, 0.5);
      eyeGroup.add(pupil);

      const catchlight = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.005, 8, 8)), scleraMat);
      catchlight.position.set(0.008, 0.009, 0.031);
      eyeGroup.add(catchlight);

      eyelid.scale.set(1, 1.15, 0.72);
      eyelid.rotation.x = -Math.PI * 0.48; // open by default
      eyeGroup.add(eyelid);

      headGroup.add(eyeGroup);
    };

    buildEye(-0.088, leftEyelid);
    buildEye(0.088, rightEyelid);

    // Eyebrows
    const leftBrow = new THREE.Mesh(
      regGeo(new THREE.CapsuleGeometry(0.011, 0.055, 4, 10)),
      hairMat
    );
    leftBrow.rotation.z = Math.PI / 2 + 0.08;
    leftBrow.position.set(-0.088, 0.222, 0.224);
    headGroup.add(leftBrow);

    const rightBrow = new THREE.Mesh(
      regGeo(new THREE.CapsuleGeometry(0.011, 0.055, 4, 10)),
      hairMat
    );
    rightBrow.rotation.z = Math.PI / 2 - 0.08;
    rightBrow.position.set(0.088, 0.222, 0.224);
    headGroup.add(rightBrow);

    // Nose & Soft Cheeks
    const nose = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.026, 16, 16)), skinMat);
    nose.scale.set(1.1, 0.9, 1.2);
    nose.position.set(0, 0.1, 0.255);
    headGroup.add(nose);

    [-1, 1].forEach((side) => {
      const cheek = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.035, 14, 14)), blushMat);
      cheek.scale.set(1.2, 0.75, 0.35);
      cheek.position.set(side * 0.135, 0.08, 0.212);
      headGroup.add(cheek);
    });

    // Articulated Speaking Mouth Group
    const mouthGroup = new THREE.Group();
    mouthGroup.position.set(0, 0.028, 0.236);
    headGroup.add(mouthGroup);

    const mouthCavity = new THREE.Mesh(
      regGeo(new THREE.SphereGeometry(0.034, 16, 14)),
      mouthCavityMat
    );
    mouthCavity.scale.set(1.3, 0.25, 0.45);
    mouthGroup.add(mouthCavity);

    const upperLip = new THREE.Mesh(
      regGeo(new THREE.TorusGeometry(0.034, 0.0085, 10, 20, Math.PI)),
      lipMat
    );
    upperLip.rotation.z = Math.PI;
    upperLip.position.set(0, 0.004, 0.01);
    mouthGroup.add(upperLip);

    const lowerJaw = new THREE.Mesh(
      regGeo(new THREE.TorusGeometry(0.033, 0.0085, 10, 20, Math.PI)),
      lipMat
    );
    lowerJaw.rotation.z = 0;
    lowerJaw.position.set(0, -0.003, 0.01);
    mouthGroup.add(lowerJaw);

    // Neat stylized chin beard / janggut (matching Image 3 narrator)
    const chinBeard = new THREE.Mesh(
      regGeo(new THREE.SphereGeometry(0.042, 16, 14)),
      hairMat
    );
    chinBeard.scale.set(1.18, 0.95, 0.55);
    chinBeard.position.set(0, -0.062, 0.212);
    headGroup.add(chinBeard);

    // Articulated Arms (Shoulder -> Upper Arm -> Elbow -> Forearm -> Wrist/Hand)
    const buildArm = (side: -1 | 1) => {
      const shoulderPivot = new THREE.Group();
      shoulderPivot.position.set(side * 0.275, 0.56, 0);
      upperBody.add(shoulderPivot);

      const upperArm = new THREE.Mesh(
        regGeo(new THREE.CapsuleGeometry(0.062, 0.18, 8, 16)),
        kokoMat
      );
      upperArm.position.y = -0.11;
      upperArm.castShadow = true;
      shoulderPivot.add(upperArm);

      const elbowPivot = new THREE.Group();
      elbowPivot.position.set(0, -0.22, 0);
      shoulderPivot.add(elbowPivot);

      const forearm = new THREE.Mesh(
        regGeo(new THREE.CapsuleGeometry(0.056, 0.17, 8, 16)),
        kokoMat
      );
      forearm.position.y = -0.1;
      forearm.castShadow = true;
      elbowPivot.add(forearm);

      const sleeveCuff = new THREE.Mesh(
        regGeo(new THREE.CylinderGeometry(0.059, 0.059, 0.035, 16)),
        kokoTrimMat
      );
      sleeveCuff.position.y = -0.18;
      elbowPivot.add(sleeveCuff);

      const handPivot = new THREE.Group();
      handPivot.position.set(0, -0.205, 0);
      elbowPivot.add(handPivot);

      const hand = new THREE.Mesh(regGeo(new THREE.SphereGeometry(0.054, 16, 16)), skinMat);
      hand.scale.set(0.92, 1.12, 0.65);
      hand.position.y = -0.035;
      handPivot.add(hand);

      const thumb = new THREE.Mesh(regGeo(new THREE.CapsuleGeometry(0.014, 0.028, 6, 10)), skinMat);
      thumb.position.set(-side * 0.042, -0.02, 0.022);
      thumb.rotation.z = side * 0.65;
      handPivot.add(thumb);

      const pointerFinger = new THREE.Mesh(
        regGeo(new THREE.CapsuleGeometry(0.013, 0.044, 6, 10)),
        skinMat
      );
      pointerFinger.position.set(-side * 0.012, -0.085, 0.012);
      handPivot.add(pointerFinger);

      const middleFinger = new THREE.Mesh(
        regGeo(new THREE.CapsuleGeometry(0.012, 0.038, 6, 10)),
        skinMat
      );
      middleFinger.position.set(side * 0.012, -0.08, 0.008);
      middleFinger.rotation.x = 0.25;
      handPivot.add(middleFinger);

      const ringFinger = new THREE.Mesh(
        regGeo(new THREE.CapsuleGeometry(0.011, 0.032, 6, 10)),
        skinMat
      );
      ringFinger.position.set(side * 0.032, -0.072, 0.004);
      ringFinger.rotation.x = 0.35;
      handPivot.add(ringFinger);

      const pinkyFinger = new THREE.Mesh(
        regGeo(new THREE.CapsuleGeometry(0.0095, 0.025, 6, 10)),
        skinMat
      );
      pinkyFinger.position.set(side * 0.046, -0.064, 0.0);
      pinkyFinger.rotation.z = -side * 0.18;
      pinkyFinger.rotation.x = 0.28;
      handPivot.add(pinkyFinger);

      return { shoulderPivot, elbowPivot, handPivot };
    };

    const rightArm = buildArm(-1); // Character's right arm (viewer's left)
    const leftArm = buildArm(1); // Character's left arm (viewer's right, points toward center circle!)

    // Pre-warm shaders on GPU
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // 9. Animation Loop & Software WebGL Pacing
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    let blinkTimer = 2.6;
    let blinkAmount = 0;

    const afterDraw = (cb: () => void) => {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) return;
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    };

    const tick = () => {
      if (disposed) return;

      const delta = Math.min(clock.getDelta(), 0.05);
      const t = clock.getElapsedTime();

      const speaking = isSpeakingRef.current;
      const focusedTopic = focusedTopicRef.current;
      if (waveTimeRef.current > 0) {
        waveTimeRef.current = Math.max(0, waveTimeRef.current - delta);
      }
      if (selectPulseRef.current > 0) {
        selectPulseRef.current = Math.max(0, selectPulseRef.current - delta);
      }
      const waving = waveTimeRef.current > 0;
      const selectProgress = selectPulseRef.current > 0 ? 1 - selectPulseRef.current / 2.4 : 0;
      const selectEnvelope =
        selectPulseRef.current > 0 ? Math.sin(selectProgress * Math.PI) : 0;
      // Early presentation sweep (peaks fast as card moves to center circle)
      const scoopEnvelope =
        selectPulseRef.current > 0
          ? Math.sin(Math.min(1, selectProgress * 1.45) * Math.PI)
          : 0;

      // Fluid breathing, torso twist & gentle weight shift (eliminates stiffness)
      const breath = Math.sin(t * 2.1) * 0.009 + Math.sin(t * 4.2) * 0.0025;
      const bounceOffset = speaking
        ? Math.abs(Math.sin(t * 3.4)) * 0.013
        : selectEnvelope * 0.022;
      upperBody.position.y = 0.62 + breath + bounceOffset;

      const idleSway = Math.sin(t * 1.15);
      const targetTorsoY =
        focusedTopic !== null
          ? 0.18 + Math.sin(t * 2.0) * 0.065 + scoopEnvelope * 0.08
          : speaking
          ? Math.sin(t * 1.8) * 0.1
          : idleSway * 0.055;
      const targetTorsoZ =
        speaking
          ? Math.cos(t * 1.7) * 0.05
          : scoopEnvelope * -0.075 + Math.sin(t * 1.1) * 0.025;
      const targetTorsoX =
        speaking ? 0.035 + Math.sin(t * 3.2) * 0.028 : scoopEnvelope * 0.06;

      upperBody.rotation.y = THREE.MathUtils.damp(upperBody.rotation.y, targetTorsoY, 5.2, delta);
      upperBody.rotation.z = THREE.MathUtils.damp(upperBody.rotation.z, targetTorsoZ, 5.2, delta);
      upperBody.rotation.x = THREE.MathUtils.damp(upperBody.rotation.x, targetTorsoX, 5.2, delta);

      characterRoot.rotation.y = THREE.MathUtils.damp(
        characterRoot.rotation.y,
        focusedTopic !== null
          ? 0.16 + Math.sin(t * 1.35) * 0.04
          : speaking
          ? Math.sin(t * 1.3) * 0.08
          : Math.sin(t * 0.7) * 0.05,
        4.5,
        delta
      );
      characterRoot.rotation.z = THREE.MathUtils.damp(
        characterRoot.rotation.z,
        scoopEnvelope * -0.022 + Math.sin(t * 1.05) * 0.012,
        4.5,
        delta
      );
      characterRoot.position.x = THREE.MathUtils.damp(
        characterRoot.position.x,
        scoopEnvelope * 0.028 + Math.sin(t * 1.05) * 0.012,
        4.5,
        delta
      );

      // Expressive Head Pose (turns gently toward center circle, nods while explaining)
      const targetHeadY =
        focusedTopic !== null
          ? 0.24 + Math.sin(t * 1.9) * 0.08
          : speaking
          ? Math.sin(t * 2.2) * 0.16
          : Math.sin(t * 0.95) * 0.095;
      const targetHeadX = speaking
        ? Math.sin(t * 4.3) * 0.075 - 0.02
        : waving
        ? -0.07 + Math.sin(t * 5) * 0.045
        : scoopEnvelope * -0.09 + Math.sin(t * 1.4) * 0.035;
      const targetHeadZ = speaking
        ? Math.cos(t * 2.1) * 0.065
        : focusedTopic !== null
        ? -0.055 + Math.sin(t * 1.6) * 0.035
        : Math.sin(t * 0.85) * 0.03;

      headGroup.rotation.y = THREE.MathUtils.damp(headGroup.rotation.y, targetHeadY, 5.8, delta);
      headGroup.rotation.x = THREE.MathUtils.damp(headGroup.rotation.x, targetHeadX, 6.2, delta);
      headGroup.rotation.z = THREE.MathUtils.damp(headGroup.rotation.z, targetHeadZ, 5.2, delta);

      // Blinking animation
      blinkTimer -= delta;
      if (blinkTimer <= 0) {
        blinkAmount = 1;
        blinkTimer = 2.6 + Math.random() * 2.1;
      }
      if (blinkAmount > 0) {
        blinkAmount = Math.max(0, blinkAmount - delta * 7.5);
        const blinkCurve = Math.sin(blinkAmount * Math.PI);
        const lidAngle = THREE.MathUtils.lerp(-Math.PI * 0.48, 0.12, blinkCurve);
        leftEyelid.rotation.x = lidAngle;
        rightEyelid.rotation.x = lidAngle;
      }

      // Eyebrow expressiveness when speaking or selecting a topic
      const browLift = speaking
        ? 0.224 + mouthOpenRef.current * 0.015
        : 0.222 + selectEnvelope * 0.014;
      leftBrow.position.y = THREE.MathUtils.damp(leftBrow.position.y, browLift, 10, delta);
      rightBrow.position.y = THREE.MathUtils.damp(rightBrow.position.y, browLift, 10, delta);

      // Real-time lip-sync mouth movement
      const mouthTarget = speaking ? mouthOpenRef.current : 0.04;
      const smoothedMouth = THREE.MathUtils.damp(
        mouthCavity.scale.y,
        0.22 + mouthTarget * 0.95,
        18,
        delta
      );
      mouthCavity.scale.y = smoothedMouth;
      lowerJaw.position.y = -0.004 - mouthTarget * 0.026;
      upperLip.position.y = 0.004 + mouthTarget * 0.006;

      // Overlapping Left Arm (viewer's right — welcoming open-palm stance matching Image 3 + fluid gestures)
      let targetLeftShoulderZ = 0.56 + Math.sin(t * 1.8) * 0.065;
      let targetLeftShoulderX = -0.18 + Math.cos(t * 1.5) * 0.055;
      let targetLeftElbowX = -0.78 + Math.sin(t * 1.8 - 0.5) * 0.08;
      let targetLeftElbowZ = 0.14 + Math.sin(t * 1.5 - 0.4) * 0.05;
      let targetLeftHandZ = 0.24 + Math.sin(t * 1.8 - 1.0) * 0.14;
      let targetLeftHandX = -0.26 + Math.cos(t * 1.8 - 0.8) * 0.1;
      let targetLeftHandY = -0.68 + Math.sin(t * 1.5) * 0.12;

      if (waving && focusedTopic === null && selectEnvelope < 0.2) {
        targetLeftShoulderZ = 1.92 + Math.sin(t * 6) * 0.12;
        targetLeftShoulderX = -0.28;
        targetLeftElbowX = -0.58;
        targetLeftElbowZ = Math.sin(t * 12) * 0.34;
        targetLeftHandZ = Math.sin(t * 12 - 0.6) * 0.38;
        targetLeftHandY = 0.25 + Math.sin(t * 6) * 0.2;
      } else if (focusedTopic !== null) {
        // Fluid open-palm presentation toward center circle + expressive conversational motion
        const gestureWave = Math.sin(t * 3.5);
        const gestureOverlap = Math.sin(t * 3.5 - 0.55);
        const wristFollow = Math.sin(t * 3.5 - 1.05);
        targetLeftShoulderZ =
          0.95 + scoopEnvelope * 0.36 + (speaking ? gestureWave * 0.18 : gestureWave * 0.08);
        targetLeftShoulderX = -0.32 - scoopEnvelope * 0.22 + Math.cos(t * 2.7) * 0.11;
        targetLeftElbowX = -0.64 - scoopEnvelope * 0.2 + gestureOverlap * 0.19;
        targetLeftElbowZ = 0.18 + scoopEnvelope * 0.18 + gestureOverlap * 0.1;
        targetLeftHandZ = 0.26 + wristFollow * 0.26 + scoopEnvelope * 0.14;
        targetLeftHandX = -0.28 + Math.cos(t * 3.5 - 0.9) * 0.2;
        targetLeftHandY = -0.62 + Math.sin(t * 3.1 - 0.7) * 0.24;
      } else if (defaultPointing && !speaking) {
        // Image 3 welcoming open-palm pose with gentle alive breathing
        targetLeftShoulderZ = 0.64 + Math.sin(t * 1.9) * 0.07;
        targetLeftShoulderX = -0.22 + Math.cos(t * 1.6) * 0.06;
        targetLeftElbowX = -0.82 + Math.sin(t * 1.9 - 0.5) * 0.08;
        targetLeftElbowZ = 0.18 + Math.sin(t * 1.5 - 0.4) * 0.05;
        targetLeftHandZ = 0.26 + Math.sin(t * 1.9 - 1.0) * 0.14;
        targetLeftHandX = -0.28 + Math.cos(t * 1.6) * 0.08;
        targetLeftHandY = -0.72 + Math.sin(t * 1.6) * 0.14;
      } else if (speaking) {
        targetLeftShoulderZ = 0.78 + Math.sin(t * 3.6) * 0.24;
        targetLeftShoulderX = -0.42 + Math.cos(t * 3.0) * 0.2;
        targetLeftElbowX = -0.78 + Math.sin(t * 4.2 - 0.5) * 0.26;
        targetLeftElbowZ = 0.15 + Math.cos(t * 3.2 - 0.4) * 0.16;
        targetLeftHandZ = 0.2 + Math.sin(t * 4.2 - 1.0) * 0.3;
        targetLeftHandX = -0.22 + Math.cos(t * 3.6 - 0.8) * 0.24;
        targetLeftHandY = -0.62 + Math.sin(t * 3.4) * 0.25;
      }

      leftArm.shoulderPivot.rotation.z = THREE.MathUtils.damp(
        leftArm.shoulderPivot.rotation.z,
        targetLeftShoulderZ,
        6.8,
        delta
      );
      leftArm.shoulderPivot.rotation.x = THREE.MathUtils.damp(
        leftArm.shoulderPivot.rotation.x,
        targetLeftShoulderX,
        6.8,
        delta
      );
      leftArm.elbowPivot.rotation.x = THREE.MathUtils.damp(
        leftArm.elbowPivot.rotation.x,
        targetLeftElbowX,
        8.0,
        delta
      );
      leftArm.elbowPivot.rotation.z = THREE.MathUtils.damp(
        leftArm.elbowPivot.rotation.z,
        targetLeftElbowZ,
        8.5,
        delta
      );
      leftArm.handPivot.rotation.z = THREE.MathUtils.damp(
        leftArm.handPivot.rotation.z,
        targetLeftHandZ,
        9.5,
        delta
      );
      leftArm.handPivot.rotation.x = THREE.MathUtils.damp(
        leftArm.handPivot.rotation.x,
        targetLeftHandX,
        9.5,
        delta
      );
      leftArm.handPivot.rotation.y = THREE.MathUtils.damp(
        leftArm.handPivot.rotation.y,
        targetLeftHandY,
        9.0,
        delta
      );

      // Overlapping Right Arm (viewer's left — symmetric welcoming open palm matching Image 3!)
      let targetRightShoulderZ = -0.62 - Math.sin(t * 1.85 + 0.6) * 0.065;
      let targetRightShoulderX = -0.2 + Math.sin(t * 1.55) * 0.055;
      let targetRightElbowX = -0.82 + Math.cos(t * 1.85) * 0.08;
      let targetRightElbowZ = -0.18 + Math.sin(t * 1.4) * 0.05;
      let targetRightHandZ = -0.26 + Math.sin(t * 1.85 - 0.8) * 0.12;
      let targetRightHandX = -0.26 + Math.cos(t * 1.6) * 0.08;
      let targetRightHandY = 0.72 + Math.sin(t * 1.4 + 0.5) * 0.12;

      if (focusedTopic !== null || speaking || scoopEnvelope > 0.02) {
        const activeWave = Math.cos(t * 3.3);
        const activeOverlap = Math.cos(t * 3.3 - 0.55);
        const activeWrist = Math.cos(t * 3.3 - 1.05);
        targetRightShoulderZ =
          -0.68 - scoopEnvelope * 0.28 - (speaking ? activeWave * 0.18 : activeWave * 0.08);
        targetRightShoulderX = -0.38 - scoopEnvelope * 0.22 + Math.sin(t * 2.9) * 0.16;
        targetRightElbowX = -0.86 - scoopEnvelope * 0.16 + activeOverlap * 0.22;
        targetRightElbowZ = -0.2 + activeOverlap * 0.12;
        targetRightHandZ = -0.24 + activeWrist * 0.26;
        targetRightHandX = -0.24 + Math.sin(t * 3.3 - 0.9) * 0.22;
        targetRightHandY = 0.68 + Math.cos(t * 3.1 - 0.6) * 0.26;
      }

      rightArm.shoulderPivot.rotation.z = THREE.MathUtils.damp(
        rightArm.shoulderPivot.rotation.z,
        targetRightShoulderZ,
        6.8,
        delta
      );
      rightArm.shoulderPivot.rotation.x = THREE.MathUtils.damp(
        rightArm.shoulderPivot.rotation.x,
        targetRightShoulderX,
        6.8,
        delta
      );
      rightArm.elbowPivot.rotation.x = THREE.MathUtils.damp(
        rightArm.elbowPivot.rotation.x,
        targetRightElbowX,
        8.0,
        delta
      );
      rightArm.elbowPivot.rotation.z = THREE.MathUtils.damp(
        rightArm.elbowPivot.rotation.z,
        targetRightElbowZ,
        8.5,
        delta
      );
      rightArm.handPivot.rotation.z = THREE.MathUtils.damp(
        rightArm.handPivot.rotation.z,
        targetRightHandZ,
        9.5,
        delta
      );
      rightArm.handPivot.rotation.x = THREE.MathUtils.damp(
        rightArm.handPivot.rotation.x,
        targetRightHandX,
        9.5,
        delta
      );
      rightArm.handPivot.rotation.y = THREE.MathUtils.damp(
        rightArm.handPivot.rotation.y,
        targetRightHandY,
        9.0,
        delta
      );

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    tick();

    // Responsive Resize Observer
    const resizeObserver = new ResizeObserver(() => {
      if (disposed || !container) return;
      const w = container.clientWidth || 320;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((tx) => tx.dispose());
      envRT.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mouthOpenRef]);

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl ${
        transparent ? 'bg-transparent' : 'bg-[#FAF7F0]'
      } ${heightClass ?? (compact ? 'h-56 sm:h-64' : 'h-72 sm:h-80')}`}
    >
      <div
        ref={mountRef}
        onClick={() => onClickRef.current?.()}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Karakter 3D interaktif santri yang dapat bergerak dan berbicara"
      />

      {contextLost && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FAF7F0] p-4 text-center">
          <p className="text-sm font-semibold text-[#142234]">Tampilan 3D sedang dipulihkan</p>
          <p className="text-xs text-slate-600 mt-1">
            Silakan muat ulang halaman jika tampilan tidak muncul.
          </p>
        </div>
      )}
    </div>
  );
}
