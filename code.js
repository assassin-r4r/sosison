const start_menu = document.getElementById('menu')
const info_btn = document.getElementById('info_btn')
const info = document.getElementById('info')
const to_menu = document.getElementById('to_menu')
const sosisons = document.getElementById('sosisons')

info_btn.addEventListener('click', () => {
    info.style.display = "flex"
    menu.style.display = "none"
})

to_menu.addEventListener('click', () => {
    info.style.display = "none"
    menu.style.display = "flex"
})