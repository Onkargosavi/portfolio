import React, { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { gsap } from 'gsap'

/*
  Cannele Opening Twist-Band Animation
  Warm Cannele palette (#fcfaf8 canvas, #bbad9e taupe-gold twisted Möbius ribbon)
  with smooth 3D rotation, scale entrance, and curtain-up reveal into the Hero.
*/
export default function TwistBand({ onComplete }) {
  const mountRef = useRef(null)

  useEffect(() => {
    const el = mountRef.current
    if (!el) return

    const W = window.innerWidth
    const H = window.innerHeight

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xfcfaf8)

    const camera = new THREE.PerspectiveCamera(38, W / H, 0.1, 100)
    camera.position.set(0, 0, 6.2)

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(W, H)
    el.appendChild(renderer.domElement)

    // Build twisted Möbius-like ribbon
    const SEGS_W = 220
    const SEGS_H = 10
    const geometry = new THREE.PlaneGeometry(5, 0.72, SEGS_W, SEGS_H)
    const pos = geometry.attributes.position

    for (let i = 0; i <= SEGS_W; i++) {
      const t = i / SEGS_W
      const angle = t * Math.PI * 2
      for (let j = 0; j <= SEGS_H; j++) {
        const idx = i + j * (SEGS_W + 1)
        const v = pos.getY(idx)
        const R = 1.55
        const twist = angle * 0.5
        const x = (R + v * Math.cos(twist)) * Math.cos(angle)
        const y = (R + v * Math.cos(twist)) * Math.sin(angle)
        const z = v * Math.sin(twist)
        pos.setXYZ(idx, x, y, z)
      }
    }
    geometry.computeVertexNormals()

    const material = new THREE.MeshStandardMaterial({
      color: 0xbbad9e,
      metalness: 0.25,
      roughness: 0.38,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
    })

    const mesh = new THREE.Mesh(geometry, material)
    mesh.scale.set(0.3, 0.3, 0.3)
    scene.add(mesh)

    // Warm studio lighting
    const ambient = new THREE.AmbientLight(0xffffff, 1.35)
    scene.add(ambient)

    const key = new THREE.DirectionalLight(0xfff6eb, 2.2)
    key.position.set(4, 6, 5)
    scene.add(key)

    const fill = new THREE.DirectionalLight(0xe8e4e3, 1.1)
    fill.position.set(-5, -3, 2)
    scene.add(fill)

    const rim = new THREE.DirectionalLight(0x1c1916, 0.7)
    rim.position.set(0, -4, -5)
    scene.add(rim)

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    }
    window.addEventListener('resize', onResize)

    let frameId
    let t = 0
    const animate = () => {
      frameId = requestAnimationFrame(animate)
      t += 0.012
      mesh.rotation.z = t * 0.45
      mesh.rotation.x = 0.38 + Math.sin(t * 0.6) * 0.14
      mesh.rotation.y = Math.cos(t * 0.4) * 0.2
      renderer.render(scene, camera)
    }
    animate()

    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(el, {
          yPercent: -102,
          duration: 0.75,
          ease: 'power3.inOut',
          onComplete: () => {
            cancelAnimationFrame(frameId)
            renderer.dispose()
            geometry.dispose()
            material.dispose()
            if (onComplete) onComplete()
          },
        })
      },
    })

    tl.to(mesh.scale, { x: 1, y: 1, z: 1, duration: 0.85, ease: 'power3.out' }, 0)
      .to(mesh.material, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 0)
      .to({}, { duration: 0.85 })
      .to(mesh.scale, { x: 1.15, y: 0.15, z: 0.8, duration: 0.35, ease: 'power2.in' })
      .to(mesh.material, { opacity: 0, duration: 0.3, ease: 'power2.in' }, '-=0.25')

    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      if (el.contains(renderer.domElement)) el.removeChild(renderer.domElement)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
    }
  }, [onComplete])

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: '#fcfaf8',
        overflow: 'hidden',
      }}
    />
  )
}
