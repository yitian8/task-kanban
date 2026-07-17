<template>
  <Teleport to="body">
    <canvas v-if="visible" ref="canvasRef" class="celebration-canvas" @click="stop"></canvas>
  </Teleport>
</template>

<script setup>
import { ref, watch, onUnmounted, nextTick } from 'vue'

const props = defineProps({
  visible: { type: Boolean, default: false },
  effect: { type: String, default: 'confetti' },
  duration: { type: Number, default: 3000 }
})

const emit = defineEmits(['complete'])

const canvasRef = ref(null)
let animationId = null
let particles = []
let startTime = 0

const colors = {
  confetti: ['#6366f1', '#f59e0b', '#ec4899', '#22c55e', '#3b82f6', '#f97316', '#8b5cf6'],
  stars: ['#f59e0b', '#fbbf24', '#fcd34d', '#fde68a', '#fef3c7'],
  hearts: ['#ef4444', '#f87171', '#fca5a5', '#ec4899', '#f472b6']
}

const shapes = {
  confetti: ['rect', 'circle'],
  stars: ['star'],
  hearts: ['heart']
}

function createParticle(canvas) {
  const effectColors = colors[props.effect] || colors.confetti
  const effectShapes = shapes[props.effect] || shapes.confetti
  return {
    x: Math.random() * canvas.width,
    y: -20,
    vx: (Math.random() - 0.5) * 8,
    vy: Math.random() * 3 + 2,
    size: Math.random() * 8 + 4,
    color: effectColors[Math.floor(Math.random() * effectColors.length)],
    shape: effectShapes[Math.floor(Math.random() * effectShapes.length)],
    rotation: Math.random() * 360,
    rotationSpeed: (Math.random() - 0.5) * 10,
    opacity: 1,
    gravity: 0.1
  }
}

function drawStar(ctx, x, y, size) {
  ctx.beginPath()
  for (let i = 0; i < 5; i++) {
    const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2
    const method = i === 0 ? 'moveTo' : 'lineTo'
    ctx[method](x + size * Math.cos(angle), y + size * Math.sin(angle))
  }
  ctx.closePath()
  ctx.fill()
}

function drawHeart(ctx, x, y, size) {
  ctx.beginPath()
  ctx.moveTo(x, y + size / 4)
  ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4)
  ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.7, x, y + size)
  ctx.bezierCurveTo(x, y + size * 0.7, x + size / 2, y + size / 2, x + size / 2, y + size / 4)
  ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4)
  ctx.closePath()
  ctx.fill()
}

function animate(canvas, ctx) {
  const elapsed = Date.now() - startTime
  if (elapsed > props.duration) {
    stop()
    return
  }

  ctx.clearRect(0, 0, canvas.width, canvas.height)

  if (particles.length < 80 && elapsed < props.duration * 0.6) {
    for (let i = 0; i < 3; i++) {
      particles.push(createParticle(canvas))
    }
  }

  particles.forEach((p, i) => {
    p.x += p.vx
    p.vy += p.gravity
    p.y += p.vy
    p.rotation += p.rotationSpeed
    p.opacity = Math.max(0, 1 - (elapsed / props.duration))

    ctx.save()
    ctx.translate(p.x, p.y)
    ctx.rotate((p.rotation * Math.PI) / 180)
    ctx.globalAlpha = p.opacity
    ctx.fillStyle = p.color

    if (p.shape === 'rect') {
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6)
    } else if (p.shape === 'circle') {
      ctx.beginPath()
      ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2)
      ctx.fill()
    } else if (p.shape === 'star') {
      drawStar(ctx, 0, 0, p.size / 2)
    } else if (p.shape === 'heart') {
      drawHeart(ctx, 0, 0, p.size / 2)
    }

    ctx.restore()
  })

  particles = particles.filter(p => p.y < canvas.height + 50 && p.opacity > 0)

  animationId = requestAnimationFrame(() => animate(canvas, ctx))
}

function start() {
  const canvas = canvasRef.value
  if (!canvas) return
  canvas.width = window.innerWidth
  canvas.height = window.innerHeight
  const ctx = canvas.getContext('2d')
  particles = []
  startTime = Date.now()
  animate(canvas, ctx)
}

function stop() {
  if (animationId) {
    cancelAnimationFrame(animationId)
    animationId = null
  }
  particles = []
  emit('complete')
}

watch(() => props.visible, async (val) => {
  if (val) {
    await nextTick()
    start()
  }
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
})
</script>

<style scoped>
.celebration-canvas {
  position: fixed;
  inset: 0;
  z-index: var(--z-celebration);
  pointer-events: none;
}
</style>