import * as THREE from "three";
import { useParts } from "@/components/kit/codeModel";
import genrefData from "@/genref-1.json";

const createGeometries = () => {
  const geometries: THREE.BufferGeometry[] = [];
  const shapesData = (genrefData as { shapes: { outer: [number, number][]; holes?: [number, number][][] }[] }).shapes;

  const positivePaths: [number, number][][] = [];

  if (shapesData[0] && shapesData[0].outer) {
    positivePaths.push(shapesData[0].outer);
  }

  if (shapesData[1] && shapesData[1].holes) {
    shapesData[1].holes.forEach((hole) => {
      if (hole && hole.length > 0) {
        positivePaths.push(hole);
      }
    });
  }

  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  positivePaths.forEach((path) => {
    path.forEach(([x, y]) => {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    });
  });
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  for (const pathPts of positivePaths) {
    if (!pathPts || pathPts.length === 0) continue;
    const shape = new THREE.Shape();
    shape.moveTo(pathPts[0][0] - cx, pathPts[0][1] - cy);
    for (let i = 1; i < pathPts.length; i++) {
      shape.lineTo(pathPts[i][0] - cx, pathPts[i][1] - cy);
    }

    const geom = new THREE.ExtrudeGeometry(shape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelOffset: 0,
      bevelSegments: 16,
      curveSegments: 64,
    });
    geom.computeVertexNormals();
    geometries.push(geom);
  }

  return geometries;
};

export default function UndefeatedLogoModel() {
  const material = useParts(
    () => ({
      chrome: new THREE.MeshPhysicalMaterial({
        name: "chrome-polished",
        color: new THREE.Color("#f4f7fa"),
        metalness: 1.0,
        roughness: 0.03,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        reflectivity: 1.0,
        ior: 2.5,
        envMapIntensity: 4.5,
      }),
    }),
    [],
  );

  const geometries = useParts(() => {
    const list = createGeometries();
    const mapObj: Record<string, THREE.BufferGeometry> = {};
    list.forEach((g, i) => {
      mapObj[`shape_${i}`] = g;
    });
    return mapObj;
  }, []);

  return (
    <group name="undefeated-logo-container">
      {/* Studio lighting for sharp rim light and high-contrast reflections */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 5, 6]} intensity={3.5} color="#ffffff" />
      <directionalLight position={[-6, 6, -6]} intensity={5.5} color="#ffffff" />
      <directionalLight position={[6, -4, -6]} intensity={4.0} color="#ffffff" />
      <directionalLight position={[0, 8, -5]} intensity={4.5} color="#ffffff" />

      {/* Main 3D uD Logo Model */}
      <group name="undefeated-logo">
        {Object.values(geometries).map((geom, idx) => (
          <mesh key={idx} geometry={geom} material={material.chrome} castShadow receiveShadow />
        ))}
      </group>
    </group>
  );
}
