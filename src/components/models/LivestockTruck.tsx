import * as THREE from "three";
import { extrudeProfile, finishes, useParts } from "@/components/kit/codeModel";
import Wheels from "@/components/models/Wheels";

type LivestockTruckProps = {
  paintColor?: string;
  className?: string;
};

const CAB_LENGTH = 1.6;
const BOX_LENGTH = 3.4;
const TOTAL_LENGTH = CAB_LENGTH + BOX_LENGTH; // 5.0
const WIDTH = 2.0;
const WHEEL_R = 0.42;
const WHEEL_X_FRONT = 1.6;
const WHEEL_X_REAR1 = -0.8;
const WHEEL_X_REAR2 = -1.8;
const TRACK = WIDTH - 0.22;

const cabShape = () => {
  const s = new THREE.Shape();
  s.moveTo(2.2, 0.45);
  s.lineTo(2.2, 1.25);
  s.quadraticCurveTo(2.15, 1.45, 1.85, 1.55); // windshield slope
  s.lineTo(1.15, 2.3);
  s.lineTo(0.7, 2.35); // cab roof
  s.lineTo(0.7, 0.45); // back of cab
  s.lineTo(2.2, 0.45);
  return s;
};

const boxShape = () => {
  const s = new THREE.Shape();
  s.moveTo(0.65, 0.55);
  s.lineTo(0.65, 2.65);
  s.lineTo(-2.45, 2.65);
  s.lineTo(-2.45, 0.55);
  s.lineTo(0.65, 0.55);
  return s;
};

export default function LivestockTruck({ paintColor = "rgb(24, 60, 38)" }: LivestockTruckProps) {
  const f = useParts(() => finishes(paintColor), [paintColor]);

  const g = useParts(
    () => ({
      cab: extrudeProfile(cabShape(), WIDTH - 0.1, 0.04),
      box: extrudeProfile(boxShape(), WIDTH - 0.05, 0.03),
      cube: new THREE.BoxGeometry(1, 1, 1),
      cylinder: new THREE.CylinderGeometry(0.5, 0.5, 1, 32),
    }),
    [],
  );

  return (
    <group name="livestock-truck">
      {/* CABIN */}
      <group name="part-cab">
        <mesh name="cab-body" geometry={g.cab} material={f.paint} />
        {/* Windshield */}
        <mesh
          name="windshield"
          geometry={g.cube}
          material={f.glass}
          position={[1.65, 1.85, 0]}
          rotation-z={-0.45}
          scale={[0.04, 0.7, WIDTH - 0.25]}
        />
        {/* Front Grille */}
        <mesh
          name="grille"
          geometry={g.cube}
          material={f.chrome}
          position={[2.22, 0.95, 0]}
          scale={[0.04, 0.75, WIDTH - 0.35]}
        />
        {/* Front Bumper */}
        <mesh
          name="bumper"
          geometry={g.cube}
          material={f.chrome}
          position={[2.25, 0.48, 0]}
          scale={[0.12, 0.28, WIDTH + 0.08]}
        />
        {/* Headlights */}
        {[1, -1].map((side) => (
          <group key={side}>
            <mesh
              name="headlight"
              geometry={g.cube}
              material={f.light}
              position={[2.24, 0.52, side * (WIDTH / 2 - 0.25)]}
              scale={[0.04, 0.16, 0.35]}
            />
            {/* Side Mirrors */}
            <mesh
              name="mirror-arm"
              geometry={g.cube}
              material={f.chrome}
              position={[1.5, 1.7, side * (WIDTH / 2 + 0.08)]}
              scale={[0.2, 0.04, 0.15]}
            />
            <mesh
              name="mirror-head"
              geometry={g.cube}
              material={f.chrome}
              position={[1.5, 1.7, side * (WIDTH / 2 + 0.16)]}
              scale={[0.1, 0.32, 0.08]}
            />
          </group>
        ))}
      </group>

      {/* LIVESTOCK CONTAINER / TRAILER */}
      <group name="part-trailer">
        <mesh name="box-body" geometry={g.box} material={f.alloy} />
        {/* Ventilation Slats (Horizontal bars for livestock trailer) */}
        {[1.0, 1.4, 1.8, 2.2].map((y) => (
          <group key={y}>
            <mesh
              geometry={g.cube}
              material={f.chrome}
              position={[-0.9, y, WIDTH / 2 + 0.01]}
              scale={[3.0, 0.08, 0.02]}
            />
            <mesh
              geometry={g.cube}
              material={f.chrome}
              position={[-0.9, y, -WIDTH / 2 - 0.01]}
              scale={[3.0, 0.08, 0.02]}
            />
          </group>
        ))}
        {/* Rear Door Trim */}
        <mesh
          name="rear-door"
          geometry={g.cube}
          material={f.trim}
          position={[-2.47, 1.6, 0]}
          scale={[0.04, 1.9, WIDTH - 0.15]}
        />
        {/* Roof Trim */}
        <mesh
          name="roof-trim"
          geometry={g.cube}
          material={f.paint}
          position={[-0.9, 2.68, 0]}
          scale={[3.1, 0.06, WIDTH - 0.04]}
        />
      </group>

      {/* CHASSIS & DETAILS */}
      <group name="part-chassis">
        {/* Main Frame Beams */}
        <mesh
          geometry={g.cube}
          material={f.trim}
          position={[-0.1, 0.42, 0]}
          scale={[TOTAL_LENGTH + 0.2, 0.18, WIDTH - 0.4]}
        />
        {/* Fuel Tanks */}
        {[1, -1].map((side) => (
          <mesh
            key={side}
            geometry={g.cylinder}
            material={f.chrome}
            position={[0.2, 0.4, side * (WIDTH / 2 - 0.12)]}
            rotation-z={Math.PI / 2}
            scale={[0.3, 1.1, 0.3]}
          />
        ))}
        {/* Rear Taillights */}
        <mesh
          geometry={g.cube}
          material={f.signal}
          position={[-2.48, 0.48, 0]}
          scale={[0.04, 0.12, WIDTH - 0.4]}
        />
      </group>

      {/* WHEELS */}
      <Wheels wheelbase={WHEEL_X_FRONT * 2} track={TRACK} radius={WHEEL_R} finishes={f} name="wheels-front" />
      <Wheels wheelbase={Math.abs(WHEEL_X_REAR1) * 2} track={TRACK} radius={WHEEL_R} finishes={f} name="wheels-rear1" />
      <Wheels wheelbase={Math.abs(WHEEL_X_REAR2) * 2} track={TRACK} radius={WHEEL_R} finishes={f} name="wheels-rear2" />
    </group>
  );
}
