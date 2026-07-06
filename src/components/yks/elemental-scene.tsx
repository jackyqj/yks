'use client'

import { useEffect, useRef } from 'react'
import * as THREE from 'three'

/**
 * ElementalScene — a three.js particle field representing the YKS brand
 * vision 以水木之火 (the fire of water and wood):
 *   • 水 Water — cyan particles flowing in soft sinusoidal currents
 *   • 木 Wood  — emerald particles rising in vertical bamboo-like strands
 *   • 火 Fire  — golden embers ascending and flickering around a glowing core
 *   • 微光 Origin — a pulsing golden core at the centre (源起微光)
 * Mouse parallax adds depth. Respects prefers-reduced-motion.
 */
export default function ElementalScene({ className }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    let width = mount.clientWidth
    let height = mount.clientHeight

    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x04101c, 0.016)

    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 1000)
    camera.position.set(0, 0, 62)

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(width, height)
    renderer.setClearColor(0x000000, 0)
    mount.appendChild(renderer.domElement)

    // Soft radial sprite texture for glowing round particles
    function makeSprite(stops: Array<[number, string]>) {
      const s = 64
      const c = document.createElement('canvas')
      c.width = c.height = s
      const ctx = c.getContext('2d')!
      const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2)
      stops.forEach(([o, col]) => g.addColorStop(o, col))
      ctx.fillStyle = g
      ctx.fillRect(0, 0, s, s)
      const t = new THREE.CanvasTexture(c)
      t.needsUpdate = true
      return t
    }

    const group = new THREE.Group()
    scene.add(group)

    // ---------- 水 Water ----------
    const waterCount = 1700
    const waterGeo = new THREE.BufferGeometry()
    const waterPos = new Float32Array(waterCount * 3)
    const waterBase = new Float32Array(waterCount * 3)
    for (let i = 0; i < waterCount; i++) {
      const x = (Math.random() - 0.5) * 150
      const y = (Math.random() - 0.5) * 95
      const z = (Math.random() - 0.5) * 85
      waterPos[i * 3] = x
      waterPos[i * 3 + 1] = y
      waterPos[i * 3 + 2] = z
      waterBase[i * 3] = x
      waterBase[i * 3 + 1] = y
      waterBase[i * 3 + 2] = z
    }
    waterGeo.setAttribute('position', new THREE.BufferAttribute(waterPos, 3))
    const waterMat = new THREE.PointsMaterial({
      size: 0.95,
      map: makeSprite([
        [0, 'rgba(255,255,255,1)'],
        [0.3, 'rgba(94,200,240,0.9)'],
        [1, 'rgba(94,200,240,0)'],
      ]),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const water = new THREE.Points(waterGeo, waterMat)
    group.add(water)

    // ---------- 木 Wood / bamboo strands ----------
    const strandCount = 14
    const perStrand = 64
    const bambooCount = strandCount * perStrand
    const bambooGeo = new THREE.BufferGeometry()
    const bambooPos = new Float32Array(bambooCount * 3)
    const bambooData: {
      x: number
      z: number
      speed: number
      phase: number
      y0: number
    }[] = []
    for (let s = 0; s < strandCount; s++) {
      const ang = (s / strandCount) * Math.PI * 2
      const rad = 18 + Math.random() * 38
      const cx = Math.cos(ang) * rad
      const cz = Math.sin(ang) * rad
      for (let p = 0; p < perStrand; p++) {
        const idx = s * perStrand + p
        const y0 = (Math.random() - 0.5) * 90
        bambooPos[idx * 3] = cx + (Math.random() - 0.5) * 1.4
        bambooPos[idx * 3 + 1] = y0
        bambooPos[idx * 3 + 2] = cz + (Math.random() - 0.5) * 1.4
        bambooData.push({
          x: cx,
          z: cz,
          speed: 0.5 + Math.random() * 0.8,
          phase: Math.random() * Math.PI * 2,
          y0,
        })
      }
    }
    bambooGeo.setAttribute('position', new THREE.BufferAttribute(bambooPos, 3))
    const bambooMat = new THREE.PointsMaterial({
      size: 0.72,
      map: makeSprite([
        [0, 'rgba(255,255,255,1)'],
        [0.3, 'rgba(79,212,154,0.9)'],
        [1, 'rgba(79,212,154,0)'],
      ]),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    })
    const bamboo = new THREE.Points(bambooGeo, bambooMat)
    group.add(bamboo)

    // ---------- 火 Fire / golden embers ----------
    const fireCount = 680
    const fireGeo = new THREE.BufferGeometry()
    const firePos = new Float32Array(fireCount * 3)
    const fireData: {
      x0: number
      z0: number
      speed: number
      phase: number
      y: number
      amp: number
    }[] = []
    for (let i = 0; i < fireCount; i++) {
      const x0 = (Math.random() - 0.5) * 44
      const z0 = (Math.random() - 0.5) * 34
      const y = -45 + Math.random() * 90
      firePos[i * 3] = x0
      firePos[i * 3 + 1] = y
      firePos[i * 3 + 2] = z0
      fireData.push({
        x0,
        z0,
        speed: 1.1 + Math.random() * 1.8,
        phase: Math.random() * Math.PI * 2,
        y,
        amp: 2 + Math.random() * 4,
      })
    }
    fireGeo.setAttribute('position', new THREE.BufferAttribute(firePos, 3))
    const fireMat = new THREE.PointsMaterial({
      size: 1.15,
      map: makeSprite([
        [0, 'rgba(255,255,255,1)'],
        [0.25, 'rgba(251,191,36,0.95)'],
        [1, 'rgba(212,175,55,0)'],
      ]),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
      opacity: 0.95,
    })
    const fire = new THREE.Points(fireGeo, fireMat)
    group.add(fire)

    // ---------- 微光 Origin core ----------
    const coreGeo = new THREE.SphereGeometry(2.3, 32, 32)
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xfde68a,
      transparent: true,
      opacity: 0.92,
      blending: THREE.AdditiveBlending,
    })
    const core = new THREE.Mesh(coreGeo, coreMat)
    group.add(core)

    const haloTex = makeSprite([
      [0, 'rgba(255,240,200,0.9)'],
      [0.4, 'rgba(251,191,36,0.4)'],
      [1, 'rgba(251,191,36,0)'],
    ])
    const haloMat = new THREE.SpriteMaterial({
      map: haloTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
    const halo = new THREE.Sprite(haloMat)
    halo.scale.set(24, 24, 1)
    group.add(halo)

    // ---------- Interaction ----------
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', onMove)

    const onResize = () => {
      width = mount.clientWidth
      height = mount.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', onResize)

    const start = performance.now()
    let raf = 0

    const updateScene = (t: number) => {
      // Water — sinusoidal currents
      const wp = waterGeo.attributes.position.array as Float32Array
      for (let i = 0; i < waterCount; i++) {
        const bx = waterBase[i * 3]
        const by = waterBase[i * 3 + 1]
        const bz = waterBase[i * 3 + 2]
        wp[i * 3] = bx + Math.sin(t * 0.3 + bz * 0.05) * 6
        wp[i * 3 + 1] = by + Math.sin(t * 0.25 + bx * 0.04) * 3
        wp[i * 3 + 2] = bz + Math.cos(t * 0.2 + by * 0.04) * 4
      }
      waterGeo.attributes.position.needsUpdate = true

      // Bamboo — rise + sway, wrap around
      const bp = bambooGeo.attributes.position.array as Float32Array
      for (let i = 0; i < bambooCount; i++) {
        const d = bambooData[i]
        let y = d.y0 + t * d.speed * 6
        y = (((y + 45) % 90) + 90) % 90 - 45
        bp[i * 3] = d.x + Math.sin(t * 0.6 + d.phase) * 1.6
        bp[i * 3 + 1] = y
        bp[i * 3 + 2] = d.z + Math.cos(t * 0.5 + d.phase) * 1.0
      }
      bambooGeo.attributes.position.needsUpdate = true

      // Fire — rising embers with flicker
      const fp = fireGeo.attributes.position.array as Float32Array
      for (let i = 0; i < fireCount; i++) {
        const d = fireData[i]
        let y = d.y + t * d.speed * 8
        y = (((y + 45) % 90) + 90) % 90 - 45
        fp[i * 3] = d.x0 + Math.sin(t * 1.2 + d.phase) * d.amp
        fp[i * 3 + 1] = y
        fp[i * 3 + 2] = d.z0 + Math.cos(t * 1.0 + d.phase) * d.amp * 0.5
      }
      fireGeo.attributes.position.needsUpdate = true

      // Core pulse
      const pulse = 1 + Math.sin(t * 1.5) * 0.13
      core.scale.setScalar(pulse)
      halo.scale.set(24 * pulse, 24 * pulse, 1)

      // Gentle group rotation
      group.rotation.y = t * 0.03
      group.rotation.x = Math.sin(t * 0.1) * 0.05
    }

    const animate = () => {
      raf = requestAnimationFrame(animate)
      const t = (performance.now() - start) / 1000
      updateScene(t)

      mouse.x += (mouse.tx - mouse.x) * 0.05
      mouse.y += (mouse.ty - mouse.y) * 0.05
      camera.position.x = mouse.x * 8
      camera.position.y = -mouse.y * 6
      camera.lookAt(0, 0, 0)

      renderer.render(scene, camera)
    }

    if (prefersReduced) {
      updateScene(0)
      renderer.render(scene, camera)
    } else {
      animate()
    }

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('resize', onResize)
      mount.removeChild(renderer.domElement)
      waterGeo.dispose()
      bambooGeo.dispose()
      fireGeo.dispose()
      coreGeo.dispose()
      waterMat.map?.dispose()
      bambooMat.map?.dispose()
      fireMat.map?.dispose()
      haloTex.dispose()
      waterMat.dispose()
      bambooMat.dispose()
      fireMat.dispose()
      coreMat.dispose()
      haloMat.dispose()
      renderer.dispose()
    }
  }, [])

  return (
    <div
      ref={mountRef}
      className={className}
      aria-hidden="true"
      role="presentation"
    />
  )
}
