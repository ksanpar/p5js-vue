<script setup lang="ts">
import p5 from 'p5';
import { useP5 } from '../composables/useP5';
import { onMounted } from 'vue';

const { continens } = useP5((p: p5) => {

 
  const palabras: string[] = [
    'Con', 'este', 'vaivén', 'finaliza', 'el', 'curso',
    'de', 'Apps', 'y', 'arte', 'multimedia', '      ', 'Hasta pronto'
  ]
  const ultimaPalabra = palabras.length - 1

  let indice = 0   
  let x = 0       
  let sentido = 1  
  let angulo = 0   

  const siguientePalabra = (chocoConDerecha: boolean) => {
    if (indice < ultimaPalabra) indice++
    sentido = -sentido
    p.textSize(100) 
    const ancho = p.textWidth(palabras[indice])
    x = chocoConDerecha ? p.width - ancho : 0
  }

  const reiniciar = () => {
    indice = 0
    sentido = 1
    x = 0
    angulo = 0
  }

  p.setup = () => {
    p.createCanvas(800, 600)
    p.textAlign(p.LEFT, p.CENTER)
  }

  p.draw = () => {
    p.background(120)
    p.fill(255)
    p.noStroke()
    p.textSize(100)

    const palabra = palabras[indice]

    if (indice === ultimaPalabra) {
      p.push()
      p.translate(p.width / 2, p.height / 2)
      p.rotate(p.radians(angulo))
      p.text(palabra, -p.textWidth(palabra) / 2, 0) 
      p.pop()
      angulo += 3
      return
    }


    const ancho = p.textWidth(palabra)
    const espacioLibre = p.width - ancho
    const velocidad = p.map(espacioLibre, 0, p.width, 2, 10, true)

    x += sentido * velocidad
    p.text(palabra, x, p.height / 2)


    if (sentido === 1 && x + ancho >= p.width) {
      siguientePalabra(true)
    } else if (sentido === -1 && x <= 0) {
      siguientePalabra(false)
    }
  }

  p.mousePressed = () => {
    if (p.mouseX < 0 || p.mouseX > p.width || p.mouseY < 0 || p.mouseY > p.height) return;

    if (indice === ultimaPalabra) {
      reiniciar()
      return
    }

    const xAnterior = x
    siguientePalabra(false) 
    p.textSize(100)
    x = p.constrain(xAnterior, 0, p.width - p.textWidth(palabras[indice]))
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