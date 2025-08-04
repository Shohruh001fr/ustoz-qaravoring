const tugma = document.getElementById("tugma")
const tugma1 = document.getElementById("tugma1")
const modal = document.getElementById("modal")
let input = document.getElementById("input")
const body = document.getElementById("body")


let arr = []

function modalochish(){
    modal.classList.add("active")
   
}
tugma.addEventListener("click" , modalochish)

function royxat(){
   arr.push(input.value)
   console.log(arr);
   document.getElementById("input").value = ""
   for(let i = 0 ; i < arr.length ; i++){
    const ul = document.createElement("ul")
    ul.append(arr[i])
    ul.className = "ul"
    body.append(ul)
}
}

tugma1.addEventListener("click" , royxat)
