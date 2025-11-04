burger = document.querySelector('.hamburger')
navbar = document.querySelector('.navbar')
navright = document.querySelector('.right')
navlist = document.querySelector('.nav-list')
burger.addEventListener('click', () => {
  navright.classList.toggle('v-nav')
  navlist.classList.toggle('v-nav')
  navbar.classList.toggle('h-nav')
})