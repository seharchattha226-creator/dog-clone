import React, { useRef, useEffect } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import gsap from "gsap"
import * as THREE from 'three'

const projectColors = {
  "tomorrowland": "#5d2a8a", "navy-pier": "#2a5a8a", "msi-chicago": "#a83232",
  "phone": "#1a8a7a", "kikk": "#d97b5a", "kennedy": "#666666", "opera": "#c9a45c"
}

const Dog = ({ activeImage, scrollPercent }) => {
  const group = useRef()
  const { scene } = useGLTF("/models/dog.glb")

  useEffect(() => {
    if (!scene || !group.current) return

    let targetRotationY = 0.4; // HERO: Thoda sa right side pe munh + body
    let targetX = 0;           
    let targetColor = new THREE.Color("#ffffff");

    if (scrollPercent < 0.15) {
      // 1. HERO STATE: Munh thoda right pe + body visibility
      targetRotationY = 0.4; 
      targetX = 0;
      targetColor = new THREE.Color("#ffffff");
    } 
    else if (scrollPercent >= 0.15 && scrollPercent < 0.85) {
      // 2. PROJECTS STATE: Side Profile
      targetRotationY = 1.2; 
      targetX = -0.8; 
      if (activeImage) {
        targetColor = new THREE.Color(projectColors[activeImage]);
      } else {
        targetColor = new THREE.Color("#ffffff");
      }
    } 
    else {
      // 3. END STATE: Dusri side samne laa kar fix karna
      // 4.5 value usko ghumayegi aur dusri side pe stop karegi
      targetRotationY = 4.5; 
      targetX = 0;           
      targetColor = new THREE.Color("#ffffff");
    }

    // GSAP Animations
    gsap.to(group.current.rotation, { 
      y: targetRotationY, 
      duration: 1.5, 
      ease: "power2.inOut" 
    });

    gsap.to(group.current.position, { 
      x: targetX, 
      duration: 1.5, 
      ease: "power2.inOut" 
    });
    
    scene.traverse((obj) => {
      if (obj.isMesh && obj.material) {
        gsap.to(obj.material.color, { 
          r: targetColor.r, 
          g: targetColor.g, 
          b: targetColor.b, 
          duration: 0.8 
        });
      }
    });

  }, [scrollPercent, activeImage, scene])

  useFrame((state) => {
    if (group.current) {
      group.current.position.y = -1.1 + Math.sin(state.clock.elapsedTime) * 0.04
    }
  })

  return <primitive object={scene} ref={group} scale={1.8} position={[0, -1.1, 0]} />
}

export default Dog