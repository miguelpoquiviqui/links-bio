const canvas = document.getElementById("bg")
const ctx = canvas.getContext("2d")

canvas.width = innerWidth
canvas.height = innerHeight

let particles = []

class Particle {
  constructor(){
    this.x = Math.random() * canvas.width
    this.y = Math.random() * canvas.height
    this.dx = (Math.random() - 0.5) * 0.6
    this.dy = (Math.random() - 0.5) * 0.6
    this.size = Math.random() * 2
  }

  draw(){
    ctx.beginPath()
    ctx.arc(this.x,this.y,this.size,0,Math.PI*2)
    ctx.fillStyle = "#1e90ff"
    ctx.fill()
  }

  update(){
    this.x += this.dx
    this.y += this.dy

    if(this.x > canvas.width || this.x < 0) this.dx *= -1
    if(this.y > canvas.height || this.y < 0) this.dy *= -1

    this.draw()
  }
}

function init(){
  particles = []
  for(let i=0;i<90;i++){
    particles.push(new Particle())
  }
}

function animate(){
  ctx.clearRect(0,0,canvas.width,canvas.height)
  particles.forEach(p => p.update())
  requestAnimationFrame(animate)
}

init()
animate()

addEventListener("resize",()=>{
  canvas.width = innerWidth
  canvas.height = innerHeight
  init()
})