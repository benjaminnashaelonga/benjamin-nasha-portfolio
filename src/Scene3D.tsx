import { useEffect, useRef } from 'react'
import * as THREE from 'three'

export default function Scene3D() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true })
    } catch {
      return // pas de WebGL : le fond normal reste visible
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5))
    host.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const sky = document.createElement('canvas')
    sky.width = 2
    sky.height = 512
    const sc = sky.getContext('2d')!
    const grad = sc.createLinearGradient(0, 0, 0, 512)
    ;[[0, '#9fd3ff'], [0.3, '#c9e6ff'], [0.45, '#f4eaff'], [0.52, '#ffe1c4'], [1, '#dff3ff']]
      .forEach(([o, c]) => grad.addColorStop(o as number, c as string))
    sc.fillStyle = grad
    sc.fillRect(0, 0, 2, 512)
    scene.background = new THREE.CanvasTexture(sky)
    scene.fog = new THREE.Fog('#eaf2ff', 25, 90)
    const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 200)
    scene.add(new THREE.HemisphereLight('#c4b5fd', '#8aa0d0', 1.6))

    function add(geo: THREE.BufferGeometry, color: string, parent: THREE.Object3D,
      x: number, y: number, z: number, glow = false) {
      const mat = glow
        ? new THREE.MeshBasicMaterial({ color, fog: false })
        : new THREE.MeshStandardMaterial({ color, roughness: 0.5, flatShading: true })
      const mesh = new THREE.Mesh(geo, mat)
      mesh.position.set(x, y, z)
      parent.add(mesh)
      return mesh
    }

    const water = new THREE.PlaneGeometry(120, 220, 50, 90)
    water.rotateX(-Math.PI / 2)
    add(water, '#7cc4ee', scene, 0, 0, -70)
    add(new THREE.SphereGeometry(4, 32, 32), '#ffd166', scene, -20, 17, -100, true)

    const boat = new THREE.Group()
    scene.add(boat)
    add(new THREE.SphereGeometry(0.35, 24, 24), '#ff8a3d', boat, 0, 1, 0, true)
    boat.add(new THREE.PointLight('#c4b5fd', 8, 12))

    const trails = ['#0891b2', '#c026d3', '#f97316'].map((color, k) =>
      Array.from({ length: 40 }, () => add(new THREE.SphereGeometry(0.09, 6, 6), color, scene, k - 1, 0.2, 0, true)))

    const projects = [['CyberSentinel', 'Cybersécurité', '#4c1d95'], ['GoodPay', 'Paiement mobile money et cartes', '#065f46'],
      ['Nasha Ride', 'Application VTC', '#9a3412'], ['Bibliothèque', 'Python, Office des Routes', '#1e3a8a']]
    const screens = projects.map(([title, sub, color]) => {
      const cv = document.createElement('canvas')
      cv.width = 640
      cv.height = 400
      const c = cv.getContext('2d')!
      c.fillStyle = color
      c.fillRect(0, 0, 640, 400)
      c.fillStyle = 'rgba(0,0,0,.35)'
      c.fillRect(0, 0, 640, 56)
      c.fillStyle = '#fff'
      c.font = 'bold 56px sans-serif'
      c.fillText(title, 36, 150)
      c.font = '28px sans-serif'
      c.fillText(sub, 36, 196)
      c.fillStyle = 'rgba(255,255,255,.22)'
      for (let i = 0; i < 9; i++) c.fillRect(40 + i * 64, 360 - ((i * 47) % 110) - 30, 44, ((i * 47) % 110) + 30)
      const m = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 4),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(cv), side: THREE.DoubleSide, fog: false }))
      scene.add(m)
      return m
    })

    const box = new THREE.BoxGeometry(1, 1, 1)
    for (let i = 0; i < 90; i++) {
      const side = i % 2 ? 1 : -1
      const h = 1 + Math.random() * 6
      const x = side * (13 + Math.random() * 14)
      const z = 8 - Math.random() * 120
      add(box, '#c3b5f5', scene, x, h / 2, z).scale.set(1.4, h, 1.4)
      add(box, '#a78bfa', scene, x, Math.random() * h, z + 0.75, true).scale.set(0.25, 0.25, 0.05)
    }

    const dot = new THREE.SphereGeometry(0.06, 6, 6)
    const flies = Array.from({ length: 120 }, () =>
      add(dot, '#8b5cf6', scene, (Math.random() - 0.5) * 30,
        0.5 + Math.random() * 8, 8 - Math.random() * 100, true))

    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      const narrow = window.innerWidth < 800
      screens.forEach((m, i) => {
        const side = i % 2 ? -1 : 1
        m.position.set(side * (narrow ? 2.6 : 7), narrow ? 6 : 3.6, -10 - i * 20)
        m.rotation.y = -side * 0.5
        m.scale.setScalar(narrow ? 0.6 : 1)
      })
    }
    let mx = 0
    const move = (e: PointerEvent) => { mx = e.clientX / window.innerWidth - 0.5 }
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', move)
    resize()

    const pos = water.attributes.position
    let progress = 0
    renderer.setAnimationLoop((ms) => {
      const t = calm ? 0 : ms / 1000
      const max = document.documentElement.scrollHeight - window.innerHeight
      const target = max > 0 ? window.scrollY / max : 0
      progress += (target - progress) * (calm ? 1 : 0.06)
      const z = -progress * 75
      boat.position.set(Math.sin(t * 0.6) * 0.3, Math.sin(t * 1.6) * 0.07, z - 1)
      boat.rotation.z = Math.sin(t * 0.9) * 0.12
      trails.forEach((list, k) => list.forEach((d, i) => {
        const f = i / list.length
        d.position.set(boat.position.x + (k - 1) * (0.3 + f * 1.8) + Math.sin(t * 3 - f * 9 + k) * f,
          1 - f * 0.7, z + f * 7)
        d.scale.setScalar(1 - f)
      }))
      screens.forEach((m, i) => { m.position.y += calm ? 0 : Math.sin(t + i * 2) * 0.003 })
      camera.position.set(calm ? 0 : mx * 2.5, 3.6, z + 8)
      camera.lookAt(0, 2.2, z - 6)
      flies.forEach((f, i) => { f.position.y += calm ? 0 : Math.sin(t * 1.5 + i) * 0.004 })
      for (let i = 0; i < pos.count; i++) {
        pos.setY(i, Math.sin(pos.getX(i) * 0.5 + t * 1.3) * 0.13 +
          Math.cos(pos.getZ(i) * 0.4 + t) * 0.13)
      }
      pos.needsUpdate = true
      renderer.render(scene, camera)
    })

    return () => {
      renderer.setAnimationLoop(null)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      scene.traverse((o) => {
        if (o instanceof THREE.Mesh) {
          o.geometry.dispose()
          o.material.map?.dispose()
          o.material.dispose()
        }
      })
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  return <div ref={ref} className="scene3d" aria-hidden="true" />
}
