document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn")
  const mainContainer = document.getElementById("mainContainer")
  const openLetterBtn = document.getElementById("openLetterBtn")
  const closeLetterBtn = document.getElementById("closeLetterBtn")
  const letterModal = document.getElementById("letterModal")
  const letterBackdrop = document.getElementById("letterBackdrop")
  const starsContainer = document.getElementById("starsContainer")
  const flotantesContainer = document.getElementById("flotantesContainer")

  startBtn.addEventListener("click", () => {
    document.getElementById("startScreen").classList.add("hidden")
    mainContainer.classList.remove("animation-paused")
    document.body.style.overflowY = "auto"
    iniciarPetalos()
    iniciarEstrellasCayendo()
  })

  function crearPetalo() {
    const contenedor = flotantesContainer
    const petalo = document.createElement("div")
    petalo.classList.add("petalo")
    petalo.innerHTML = "❁"

    petalo.style.left = `${Math.random() * 100}vw`
    petalo.style.fontSize = `${Math.random() * 1.2 + 1}rem`
    petalo.style.animationDuration = `${Math.random() * 5 + 8}s`
    petalo.style.animationDelay = `${Math.random() * 5}s`

    contenedor.appendChild(petalo)

    setTimeout(() => {
      if (petalo.parentNode) {
        petalo.parentNode.removeChild(petalo)
      }
    }, 15000)
  }

  function iniciarPetalos() {
    for (let i = 0; i < 28; i++) {
      crearPetalo()
    }
    setInterval(crearPetalo, 2000)
  }

  function crearEstrella() {
    const estrella = document.createElement("div")
    estrella.classList.add("star")
    estrella.style.left = `${Math.random() * 100}vw`
    estrella.style.animationDuration = `${Math.random() * 2 + 2}s`
    estrella.style.animationDelay = `${Math.random() * 2}s`

    starsContainer.appendChild(estrella)

    setTimeout(() => {
      if (estrella.parentNode) {
        estrella.parentNode.removeChild(estrella)
      }
    }, 5000)
  }

  function iniciarEstrellasCayendo() {
    for (let i = 0; i < 15; i++) {
      setTimeout(() => crearEstrella(), i * 200)
    }
    setInterval(crearEstrella, 800)
  }

  openLetterBtn.addEventListener("click", function () {
    letterModal.classList.add("active")

    if (navigator.vibrate) {
      navigator.vibrate([50, 30, 50])
    }

    crearExplosionCorazones()

    this.style.transform = "scale(0.95)"
    setTimeout(() => {
      this.style.transform = "scale(1)"
    }, 150)
  })

  closeLetterBtn.addEventListener("click", () => {
    letterModal.classList.remove("active")
  })

  letterBackdrop.addEventListener("click", () => {
    letterModal.classList.remove("active")
  })

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && letterModal.classList.contains("active")) {
      letterModal.classList.remove("active")
    }
  })

  function crearExplosionCorazones() {
    const simbolos = ["💛", "🌻", "✨", "🌟", "💫", "💕"]

    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const particula = document.createElement("div")
        particula.innerHTML = simbolos[Math.floor(Math.random() * simbolos.length)]
        particula.style.position = "fixed"
        particula.style.left = "50%"
        particula.style.top = "50%"
        particula.style.fontSize = Math.random() * 10 + 20 + "px"
        particula.style.pointerEvents = "none"
        particula.style.zIndex = "2001"
        particula.style.color = `hsl(${Math.random() * 60 + 30}, 80%, 60%)`

        document.body.appendChild(particula)

        const angulo = (Math.PI * 2 * i) / 20
        let x = 0,
          y = 0,
          opacidad = 1

        const animar = () => {
          x += Math.cos(angulo) * 4
          y += Math.sin(angulo) * 4 + 1.5 // Gravedad
          opacidad -= 0.015

          particula.style.transform = `translate(${x}px, ${y}px) rotate(${x * 2}deg) scale(${opacidad})`
          particula.style.opacity = opacidad

          if (opacidad > 0) {
            requestAnimationFrame(animar)
          } else {
            if (particula.parentNode) {
              document.body.removeChild(particula)
            }
          }
        }

        animar()
      }, i * 30)
    }
  }

  document.addEventListener("mousemove", (e) => {
    if (Math.random() < 0.03) {
      // 3% de probabilidad
      const particula = document.createElement("div")
      particula.innerHTML = "✨"
      particula.style.position = "fixed"
      particula.style.left = e.clientX - 6 + "px"
      particula.style.top = e.clientY - 6 + "px"
      particula.style.fontSize = "12px"
      particula.style.pointerEvents = "none"
      particula.style.zIndex = "999"
      particula.style.color = "#D4AF37"
      particula.style.animation = "sparkle 1.5s ease-out forwards"

      document.body.appendChild(particula)

      setTimeout(() => {
        if (particula.parentNode) {
          particula.parentNode.removeChild(particula)
        }
      }, 1500)
    }
  })

  function crearParticulaAmor() {
    const particula = document.createElement("div")
    const simbolos = ["💛", "✨", "🌟", "💫", "🌻"]
    particula.innerHTML = simbolos[Math.floor(Math.random() * simbolos.length)]
    particula.style.position = "fixed"
    particula.style.left = Math.random() * 100 + "vw"
    particula.style.top = "100vh"
    particula.style.fontSize = Math.random() * 8 + 12 + "px"
    particula.style.pointerEvents = "none"
    particula.style.zIndex = "3"
    particula.style.animation = `float-hearts ${Math.random() * 3 + 6}s linear forwards`
    particula.style.opacity = "0.8"

    document.body.appendChild(particula)

    setTimeout(() => {
      if (particula.parentNode) {
        particula.parentNode.removeChild(particula)
      }
    }, 9000)
  }

  setInterval(crearParticulaAmor, 1500)

  setInterval(() => {
    const luz = document.createElement("div")
    luz.style.position = "fixed"
    luz.style.width = Math.random() * 3 + 2 + "px"
    luz.style.height = luz.style.width
    luz.style.background = "#D4AF37"
    luz.style.borderRadius = "50%"
    luz.style.left = Math.random() * 100 + "vw"
    luz.style.top = Math.random() * 100 + "vh"
    luz.style.pointerEvents = "none"
    luz.style.zIndex = "5"
    luz.style.filter = "blur(1px)"
    luz.style.animation = "twinkle-stars 3s ease-in-out forwards"
    luz.style.opacity = "0.7"

    document.body.appendChild(luz)

    setTimeout(() => {
      if (luz.parentNode) {
        luz.parentNode.removeChild(luz)
      }
    }, 3000)
  }, 2000)

  setTimeout(() => {
    mainContainer.style.opacity = "1"
    mainContainer.style.transform = "translateY(0)"
  }, 500)
})

const style = document.createElement("style")
style.textContent = `
    @keyframes float-hearts {
        from {
            transform: translateY(0) rotate(0deg);
            opacity: 0.8;
        }
        to {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }
    
    @keyframes sparkle {
        0% {
            transform: scale(0) rotate(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1) rotate(180deg);
            opacity: 0.8;
        }
        100% {
            transform: scale(0) rotate(360deg);
            opacity: 0;
        }
    }
    
    .star {
        position: absolute;
        width: 2px;
        height: 2px;
        background: white;
        border-radius: 50%;
        opacity: 0;
        animation: falling-star 3s linear infinite;
    }
`
document.head.appendChild(style)

console.log("💛 ¡Un girasol digital lleno de amor para ti! 💛")
console.log("🌻 Cada pétalo fue programado con cariño 🌻")
console.log("✨ Espero que esta sorpresa llene tu corazón de alegría ✨")
