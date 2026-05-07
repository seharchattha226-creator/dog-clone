export default function Background() {
  return (
    <group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
        <planeGeometry args={[30, 30]} />
        <meshStandardMaterial color="#0a0a0a" />
      </mesh>

      <mesh position={[0, 2, -6]}>
        <boxGeometry args={[12, 6, 0.5]} />
        <meshStandardMaterial color="#111111" />
      </mesh>

      <mesh position={[3, 1, -3]}>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshStandardMaterial emissive="white" />
      </mesh>

    </group>
  )
}