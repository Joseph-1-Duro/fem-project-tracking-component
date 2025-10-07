const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active")
    menu.classList.toggle('active')

    if (menuBtn.classList.contains("active")) {
        // console.log("Menu is open")
        document.documentElement.style.overflow = 'hidden'
    } else {
        document.documentElement.style.overflow = 'auto'
    }
})

function windowResize () {
    const breakpoint = 768;
    
    if(window.innerWidth >= breakpoint) {
        document.documentElement.style.overflow = 'auto'
        menu.classList.remove("active")
        menuBtn.classList.remove("active")
    }
}

function throttle(action, delay) {
    let lastCall = 0;

    return (...args) => {
        let now = new Date().getTime();

        if (now - lastCall >= delay) {
            return action(...args)
        }
    }
}

window.addEventListener("resize", throttle(windowResize, 500))