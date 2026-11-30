import * as THREE from "three";

/** Rounded rectangle centred on the origin. */
export function roundedRectShape(w: number, h: number, r: number) {
  const shape = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  const radius = Math.min(r, Math.min(w, h) / 2);

  shape.moveTo(x + radius, y);
  shape.lineTo(x + w - radius, y);
  shape.quadraticCurveTo(x + w, y, x + w, y + radius);
  shape.lineTo(x + w, y + h - radius);
  shape.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  shape.lineTo(x + radius, y + h);
  shape.quadraticCurveTo(x, y + h, x, y + h - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

/** Chamfered, bevelled case slab. */
export function createCaseGeometry(
  w: number,
  h: number,
  r: number,
  depth: number,
  bevel = 0.05,
) {
  const geo = new THREE.ExtrudeGeometry(roundedRectShape(w, h, r), {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel * 0.9,
    bevelSegments: 3,
    curveSegments: 18,
    steps: 1,
  });
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

/** Flat face geometry with 0..1 UVs (ShapeGeometry does not normalise UVs). */
export function createScreenGeometry(w: number, h: number, r: number) {
  const geo = new THREE.ShapeGeometry(roundedRectShape(w, h, r), 24);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    uv.setXY(i, (pos.getX(i) + w / 2) / w, (pos.getY(i) + h / 2) / h);
  }
  uv.needsUpdate = true;
  return geo;
}

/**
 * Sweeps a rounded-rectangle cross section along a curve.
 * Width stays parallel to world X so the band keeps a believable twist.
 */
export function createStrapGeometry(
  curve: THREE.CatmullRomCurve3,
  width: number,
  thickness: number,
  segments = 56,
) {
  const RADIAL = 16;
  const positions: number[] = [];
  const indices: number[] = [];
  const axisX = new THREE.Vector3(1, 0, 0);
  const up = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const point = new THREE.Vector3();

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    curve.getPointAt(t, point);
    curve.getTangentAt(t, tangent).normalize();
    up.crossVectors(axisX, tangent).normalize().negate();

    // gentle taper towards the clasp
    const taper = 1 - 0.16 * Math.pow(t, 1.4);

    for (let j = 0; j < RADIAL; j++) {
      const angle = (j / RADIAL) * Math.PI * 2;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const sx = Math.sign(cos) * Math.pow(Math.abs(cos), 0.55);
      const sy = Math.sign(sin) * Math.pow(Math.abs(sin), 0.55);
      const ox = sx * (width * 0.5) * taper;
      const oy = sy * (thickness * 0.5);

      positions.push(
        point.x + axisX.x * ox + up.x * oy,
        point.y + axisX.y * ox + up.y * oy,
        point.z + axisX.z * ox + up.z * oy,
      );
    }
  }

  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < RADIAL; j++) {
      const a = i * RADIAL + j;
      const b = i * RADIAL + ((j + 1) % RADIAL);
      const c = (i + 1) * RADIAL + ((j + 1) % RADIAL);
      const d = (i + 1) * RADIAL + j;
      indices.push(a, b, d, b, c, d);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
