import * as THREE from "three";
import { MeshReflectorMaterial } from "@react-three/drei";
import { useParts } from "@/components/kit/codeModel";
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
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.035,
      bevelOffset: 0,
      bevelSegments: 16,
      curveSegments: 64,
    });
    geom.center();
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
      {/* Lights for soft key light & subtle glowing rim edges */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[4, 5, 6]} intensity={3.0} color="#ffffff" />
      <directionalLight position={[-6, 6, -6]} intensity={5.5} color="#ffffff" />
      <directionalLight position={[6, -4, -6]} intensity={4.0} color="#ffffff" />
      <directionalLight position={[0, 8, -5]} intensity={4.5} color="#ffffff" />

      {/* Main 3D uD Logo Model */}
      <group name="undefeated-logo">
        {Object.values(geometries).map((geom, idx) => (
          <mesh key={idx} geometry={geom} material={material.chrome} castShadow receiveShadow />
        ))}
      </group>

      {/* Faint floor reflection plane on pure black background */}
      <mesh position={[0, -2.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[30, 30]} />
        <MeshReflectorMaterial
          blur={[400, 100]}
          resolution={512}
          mirror={0.4}
          mixBlur={0.85}
          mixStrength={1.8}
          roughness={0.4}
          depthScale={1.2}
          minDepthThreshold={0.4}
          maxDepthThreshold={1.4}
          color="#000000"
          metalness={0.9}
        />
      </mesh>
    </group>
  );
}
