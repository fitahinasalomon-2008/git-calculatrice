const boutons = document.querySelectorAll(".touche")
const ecran = document.querySelector("#ecran")
const ac = document.querySelector(".suprr")

boutons.forEach(function(touche) {
    touche.addEventListener("click", function(){
        ecran.value += touche.textContent
    })
})
ac.addEventListener("click", function(){
    ecran.value = ""
})

function calcul() {
    ecran.value = eval(ecran.value)
}