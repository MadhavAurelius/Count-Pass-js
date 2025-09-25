let countEl = document.getElementById("count-el")
let state = document.getElementById("state")

let count = 0
function increment (){
count = count + 1   
   countEl.innerText =count

}

function save(){

    let Join = count + "-"
    document.getElementById('state').textContent += Join
       countEl.innerText =0

count = 0
}       

