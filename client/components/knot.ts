import {
  Curve, Euler, Matrix4, Mesh, OrthographicCamera, Scene, ShaderMaterial, TubeGeometry, Vector3, WebGLRenderer,
} from 'three';

// A closed trefoil. Arc-length sampling keeps the ridges evenly spaced through the bends.
class Trefoil extends Curve<Vector3> {
  constructor() {
    super();
    this.arcLengthDivisions = 1200;
  }
  getPoint(t: number, point = new Vector3()) {
    const a = t * Math.PI * 2;
    return point.set(
      0.86 * Math.sin(a) + 2 * Math.sin(2 * a),
      0.86 * Math.cos(a) - 2 * Math.cos(2 * a),
      -1.38 * Math.sin(3 * a),
    );
  }
}

function makeKnot() {
  const ribs = 192;
  const sides = 48;
  const profile = [0.045, 0.034, 0.011, 0, 0.011, 0.034];
  const geometry = new TubeGeometry(new Trefoil(), ribs * profile.length, 0.71, sides, true);
  const { position, normal } = geometry.attributes;
  // Keep the large-scale normal for broad studio reflections. Compute the
  // actual corrugated surface normals separately for the specular glints.
  geometry.setAttribute('smoothNormal', normal.clone());
  for (let i = 0; i < position.count; i++) {
    const offset = profile[Math.floor(i / (sides + 1)) % profile.length];
    position.setXYZ(
      i,
      position.getX(i) + normal.getX(i) * offset,
      position.getY(i) + normal.getY(i) * offset,
      position.getZ(i) + normal.getZ(i) * offset,
    );
  }
  geometry.computeVertexNormals();

  const material = new ShaderMaterial({
    vertexShader: `
      attribute vec3 smoothNormal;
      varying vec3 vNormal;
      varying vec3 vSmooth;
      varying float vDepth;
      varying float vRib;
      void main() {
        vec4 point = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalMatrix * normal;
        vSmooth = normalMatrix * smoothNormal;
        vDepth = point.z + 10.0;
        vRib = uv.x * ${ribs.toFixed(1)};
        gl_Position = projectionMatrix * point;
      }
    `,
    fragmentShader: `
      varying vec3 vNormal;
      varying vec3 vSmooth;
      varying float vDepth;
      varying float vRib;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 s = normalize(vSmooth);
        vec3 key = normalize(vec3(-0.55, 0.78, 0.52));
        vec3 fill = normalize(vec3(0.92, 0.45, 0.14));
        vec3 eye = vec3(0.0, 0.0, 1.0);
        float crest = 0.5 + 0.5 * cos(6.2831853 * vRib);
        float depth = 0.09 + 0.91 * smoothstep(-1.3, 1.85, vDepth);
        float rim = pow(1.0 - max(0.0, s.z), 3.0);
        float diffuse = 0.10 + 0.54 * max(dot(s,key), 0.0) + 0.42 * max(dot(s,fill), 0.0);
        float side = max(0.0, dot(n,key));
        float highlight = pow(max(dot(n, normalize(eye+key)), 0.0), 32.0);
        float sheen = pow(max(dot(s, normalize(eye+key)), 0.0), 13.0);
        float edge = pow(max(dot(n, normalize(eye+fill)), 0.0), 44.0);
        vec3 lacquer = vec3(1.0, 0.003, 0.006) * (diffuse * (0.34 + 0.9 * crest) + side * 0.2);
        lacquer += vec3(1.0, 0.055, 0.014) * (0.49 * rim + 0.32 * sheen) * crest;
        lacquer += vec3(1.0, 0.78, 0.65) * (highlight + 0.68 * edge) * (0.15 + 0.85 * crest);
        gl_FragColor = vec4(lacquer * depth, 1.0);
        #include <colorspace_fragment>
      }
    `,
  });
  return new Mesh(geometry, material);
}

function webglView(canvas: HTMLCanvasElement, context: WebGL2RenderingContext) {
  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  const scene = new Scene();
  const camera = new OrthographicCamera(-3.84, 3.84, 3.84, -3.84, 1, 20);
  camera.position.z = 10;
  const knot = makeKnot();
  scene.add(knot);
  return {
    resize(size: number) { renderer.setSize(size, size, false); },
    draw(rotation: Euler) {
      knot.rotation.copy(rotation);
      renderer.render(scene, camera);
    },
    dispose() {
      knot.geometry.dispose();
      knot.material.dispose();
      renderer.dispose();
    },
  };
}

// Project cross-sections of the same Three.js curve if WebGL is unavailable.
// Each circular rib appears as an ellipse whose short axis depends on its tilt.
function canvasView(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;
  const curve = new Trefoil();
  const ribs = Array.from({ length: 168 }, (_, i) => ({
    center: curve.getPointAt(i / 168),
    tangent: curve.getTangentAt(i / 168),
    p: new Vector3(),
    t: new Vector3(),
  }));
  const matrix = new Matrix4();
  return {
    resize(size: number) { canvas.width = canvas.height = size; },
    draw(rotation: Euler) {
      matrix.makeRotationFromEuler(rotation);
      for (const rib of ribs) {
        rib.p.copy(rib.center).applyMatrix4(matrix);
        rib.t.copy(rib.tangent).applyMatrix4(matrix);
      }
      ribs.sort((a, b) => a.p.z - b.p.z);
      const scale = canvas.width / 7.68;
      ctx.setTransform(scale, 0, 0, -scale, canvas.width / 2, canvas.height / 2);
      ctx.clearRect(-4, -4, 8, 8);
      ctx.fillStyle = '#090909';
      for (const { p, t } of ribs) {
        const angle = Math.atan2(t.y, t.x);
        const light = Math.sin(angle + 0.9);
        const gloss = 0.5 + 0.31 * light;
        const depth = Math.max(0.18, Math.min(1, (p.z + 2.1) / 3.3));
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(angle);
        const gradient = ctx.createLinearGradient(0, -0.77, 0, 0.77);
        gradient.addColorStop(0, '#fa3026');
        gradient.addColorStop(0.06, '#5b0005');
        gradient.addColorStop(gloss - 0.1, '#df0811');
        gradient.addColorStop(gloss, '#ff6751');
        gradient.addColorStop(gloss + 0.1, '#ec0a0b');
        gradient.addColorStop(0.94, '#490009');
        gradient.addColorStop(1, '#ff2921');
        ctx.beginPath();
        ctx.ellipse(0, 0, 0.23 + 0.54 * Math.abs(t.z), 0.77, 0, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.fillStyle = 'rgba(23,0,4,' + (1 - depth) + ')';
        ctx.fill();
        ctx.strokeStyle = '#29000299';
        ctx.lineWidth = 0.027;
        ctx.stroke();
        ctx.restore();
      }
    },
    dispose() {},
  };
}

export function createKnot(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  const view = context ? webglView(canvas, context) : canvasView(canvas);
  if (!view) return null;
  const rotation = new Euler();
  const fps = context ? 60 : 30;

  let elapsed = 0;
  let previous = 0;
  let frame = 0;
  let targetX = 0;
  let targetY = 0;
  let x = 0;
  let y = 0;

  function draw() {
    rotation.set(
      0.29 * Math.sin(elapsed * 0.38 - 0.35) + y,
      0.36 * Math.cos(elapsed * 0.32 + 0.92) + x,
      0.09 + elapsed * 0.14,
      'XYZ',
    );
    view!.draw(rotation);
  }

  function tick(now: number) {
    frame = requestAnimationFrame(tick);
    if (previous && now - previous < 1000 / fps - 1) return;
    const dt = previous ? Math.min((now - previous) / 1000, 0.06) : 0;
    previous = now;
    elapsed += dt;
    const ease = 1 - Math.exp(-6 * dt);
    x += (targetX - x) * ease;
    y += (targetY - y) * ease;
    draw();
  }

  function running(active: boolean) {
    if (active && !frame) {
      previous = 0;
      frame = requestAnimationFrame(tick);
    } else if (!active) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }

  function resize() {
    const size = Math.min(1080, Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 1.75)));
    if (!size) return;
    view!.resize(size);
    draw();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  resize();

  function tilt(event: PointerEvent) {
    if (event.pointerType === 'touch') return;
    const rect = canvas.getBoundingClientRect();
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.85;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.85;
  }
  function reset() {
    targetX = targetY = 0;
  }
  canvas.addEventListener('pointermove', tilt);
  canvas.addEventListener('pointerleave', reset);
  return {
    running,
    dispose() {
      running(false);
      canvas.removeEventListener('pointermove', tilt);
      canvas.removeEventListener('pointerleave', reset);
      observer.disconnect();
      view!.dispose();
    },
  };
}
