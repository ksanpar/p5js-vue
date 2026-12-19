<script setup lang="ts">
// enjambre de partículas de colores que gira alrededor del cursor del ratón
// al mover el ratón el enjambre te sigue 
// al hacer click las partículas salen disparadas y aparecen nuevas 
// los colores cambian solos con el tiempo
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';


interface Particula {
  x: number
  y: number
  vx: number 
  vy: number 
  tono: number 
  tamano: number
}

const { continens } = useP5((p: p5) => {

  const particulasIniciales = 80
  const particulasMaximas = 400
  const particulas: Particula[] = []

  const crearParticula = (x: number, y: number): Particula => ({
    x,
    y,
    vx: p.random(-2, 2),
    vy: p.random(-2, 2),
    tono: p.random(180, 300),
    tamano: p.random(3, 9)
  })

  p.setup = () => {
    p.createCanvas(800, 600)
    p.colorMode(p.HSB, 360, 100, 100, 100)
    p.noStroke()
    for (let i = 0; i < particulasIniciales; i++) {
      particulas.push(crearParticula(p.random(p.width), p.random(p.height)))
    }
  }

  p.draw = () => {
    p.background(240, 40, 8, 25)

    const dentro = p.mouseX >= 0 && p.mouseX <= p.width && p.mouseY >= 0 && p.mouseY <= p.height
    const objetivoX = dentro ? p.mouseX : p.width / 2
    const objetivoY = dentro ? p.mouseY : p.height / 2

    for (const particula of particulas) {
      const dx = objetivoX - particula.x
      const dy = objetivoY - particula.y
      const distancia = Math.max(p.dist(particula.x, particula.y, objetivoX, objetivoY), 1)

      particula.vx += dx * 0.0008 + (-dy / distancia) * 0.12
      particula.vy += dy * 0.0008 + (dx / distancia) * 0.12

      particula.vx *= 0.96
      particula.vy *= 0.96

      particula.x += particula.vx
      particula.y += particula.vy

      particula.tono = (particula.tono + 0.3) % 360

      p.fill(particula.tono, 80, 100, 80)
      p.circle(particula.x, particula.y, particula.tamano)
    }
  }

  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    for (const particula of particulas) {
      const angulo = p.atan2(particula.y - p.mouseY, particula.x - p.mouseX)
      particula.vx += p.cos(angulo) * 12
      particula.vy += p.sin(angulo) * 12
    }

    for (let i = 0; i < 30 && particulas.length < particulasMaximas; i++) {
      particulas.push(crearParticula(p.mouseX, p.mouseY))
    }
  }

});

onMounted(() => {
  if (continens.value) {
    continens.value.style.boxShadow = '2px 2px 10px rgba(0, 0, 0, 0.15)'
  }
})

</script>

<template>
  <div class="flex justify-center mt-6">
    <div class="w-fit" ref="continens"></div>
  </div>

</template>


<style scoped>

</style>