const start_menu = document.getElementById('menu')
const start_btn = document.getElementById('start_btn')
const info_btn = document.getElementById('info_btn')
const info = document.getElementById('info')
const to_menu = document.querySelectorAll('.to_menu')
const sosisons = document.getElementById('sosisons')
let user_sosisons = Number(localStorage.getItem('user_sosisons')) || 0
document.getElementById('menu_sosisons').textContent = user_sosisons


start_btn.addEventListener('click', () => {

    if (localStorage.getItem('date_eat') === today) {
        alert('Вы сегодня уже ели сосисон! Приходите завтра!')
        return
    }

    menu.style.display = "none"
    sosisons.style.display = "flex"
})

info_btn.addEventListener('click', () => {
    info.style.display = "flex"
    menu.style.display = "none"
})

to_menu.forEach((btn) => {
    btn.addEventListener('click', () => {
        menu.style.display = "flex"
        info.style.display = "none"
        sosisons.style.display = "none"
    })
})



const to_olivye = document.getElementById('to_olivye')
const olivye1 = document.getElementById('olivye1')
const olivye1_btn = document.getElementById('olivye1_btn')
const olivye2 = document.getElementById('olivye2')
const olivye2_btn = document.getElementById('olivye2_btn')
const olivye3 = document.getElementById('olivye3')
const olivye3_btn = document.getElementById('olivye3_btn')
const olivye4 = document.getElementById('olivye4')
const olivye4_btn = document.getElementById('olivye4_btn')
const olivye5 = document.getElementById('olivye5')
const olivye5_btn = document.getElementById('olivye5_btn')
const olivye6 = document.getElementById('olivye6')
const olivye6_btn = document.getElementById('olivye6_btn')
const olivye7 = document.getElementById('olivye7')
const olivye7_btn = document.querySelectorAll('.olivye7_btn')
const olivye8 = document.getElementById('olivye8')
const olivye8_btn = document.getElementById('olivye8_btn')
const olivye9 = document.getElementById('olivye9')
const olivye9_btn = document.getElementById('olivye9_btn')
const olivye10 = document.getElementById('olivye10')
const olivye10_btn = document.getElementById('olivye10_btn')
const status = document.getElementById('status')

to_olivye.addEventListener('click', () => {
    sosisons.style.display = "none"
    olivye1.style.display = "flex"
})

olivye1_btn.addEventListener('click', () => {
    olivye1.style.display = "none"
    olivye2.style.display = "flex"
})
olivye2_btn.addEventListener('click', () => {
    olivye2.style.display = "none"
    olivye3.style.display = "flex"
})
olivye3_btn.addEventListener('click', () => {
    olivye3.style.display = "none"
    olivye4.style.display = "flex"
})
olivye4_btn.addEventListener('click', () => {
    olivye4.style.display = "none"
    olivye5.style.display = "flex"
})
olivye5_btn.addEventListener('click', () => {
    olivye5.style.display = "none"
    olivye6.style.display = "flex"
})
olivye6_btn.addEventListener('click', () => {
    olivye6.style.display = "none"
    olivye7.style.display = "flex"
})
olivye7_btn.forEach((btn) => {
    btn.addEventListener('click', () => {
        olivye7.style.display = "none"
        olivye8.style.display = "flex"
    })
})
olivye8_btn.addEventListener('click', () => {
    olivye8.style.display = "none"
    olivye9.style.display = "flex"
    status.classList.add('move-40s')
    setTimeout(function () {
        olivye9.style.display = "none"
        olivye10.style.display = "flex"
        const today = new Date().toLocaleDateString()
        localStorage.setItem('date_eat', today)
        user_sosisons += 1
        localStorage.setItem('user_sosisons', user_sosisons)
    }, 40000)
})
olivye10_btn.addEventListener('click', () => {
    olivye10.style.display = "none"
    start_menu.style.display = "flex"
})