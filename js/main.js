
let clounds = document.querySelectorAll('.cloud')
let boat = document.querySelector('.boat')
let h1 = document.querySelector('h1')

let txt = h1.textContent
h1.textContent = ''


function str(i = 0) {
     h1.textContent += txt[i]
     i++

     if(i < txt.length) {
        setTimeout(() => {
            str(i)
        }, 300)
     }
}
str()



window.addEventListener('scroll', function() {
    let windowY = window.scrollY
    clounds.forEach(cloud => {
        let dataSpeed = cloud.getAttribute('data-speed')
        cloud.style.transform = `translate(${windowY * dataSpeed}px)`
    })

    let dataSpeed = boat.getAttribute('data-speed')
    boat.style.transform = `translate(${windowY * dataSpeed}px)`

})