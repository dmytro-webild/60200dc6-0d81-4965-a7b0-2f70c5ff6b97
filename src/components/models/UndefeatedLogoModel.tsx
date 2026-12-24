import * as THREE from "three";
import { finishes, useParts } from "@/components/kit/codeModel";
import genrefData from "@/genref-1.json";

const createGeometries = () => {
  const geometries: THREE.BufferGeometry[] = [];
  const shapesData = (genrefData as { shapes: { outer: [number, number][]; holes?: [number, number][][] }[] }).shapes;

  for (const item of shapesData) {
    if (!item.outer || item.outer.length === 0) continue;
    const shape = new THREE.Shape();
    shape.moveTo(item.outer[0][0], item.outer[0][1]);
    for (let i = 1; i < item.outer.length; i++) {
      shape.lineTo(item.outer[i][0], item.outer[i][1]);
    }
    if (item.holes && item.holes.length > 0) {
      for (const h of item.holes) {
        if (h.length === 0) continue;
        const path = new THREE.Path();
        path.moveTo(h[0][0], h[0][1]);
        for (let i = 1; i < h.length; i++) {
          path.lineTo(h[i][0], h[i][1]);
        }
        shape.holes.push(path);
      }
    }

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.25,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.02,
      bevelSegments: 4,
      curveSegments: 32,
    });
    geom.center();
    geom.computeVertexNormals();
    geometries.push(geom);
  }

  return geometries;
};

export default function UndefeatedLogoModel() {
  const f = useParts(() => finishes("#d0d4dc"), []);
  const geometries = useParts(() => {
    const list = createGeometries();
    const mapObj: Record<string, THREE.BufferGeometry> = {};
    list.forEach((g, i) => {
      mapObj[`shape_${i}`] = g;
    });
    return mapObj;
  }, []);

  return (
    <group name="undefeated-logo">
      {Object.values(geometries).map((geom, idx) => (
        <mesh key={idx} geometry={geom} material={f.chrome} />
      ))}
    </group>
  );
}
