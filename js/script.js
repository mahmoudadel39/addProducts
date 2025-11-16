//      var count =1
//  var arr = [
//     {
//         id : count,
//         name:"mahmoud",
//         age:14,
        

//     }
// ]

// var name = prompt("enter your name")
// var age = prompt ("enter your age ")

// //to add person to your database 
// function addPerson(x,y){
//     count++
       
// arr.push({
//     id:count,
//     name:x,
//     age:y
// })
// }

// //to make loop
// while(count!=100){
    
    
// addPerson(name,age)
// console.log(arr)

// }va
var nameProduct =document.querySelector("#input1")

var price =document.querySelector("#input2")
var addBtn= document.getElementById("add")
var container = document.getElementById("container")
addBtn.style.width = "150px"
addBtn.style.height="30px"
addBtn.style.fontSize="18px"
addBtn.style.color= "white"
addBtn.style.background="green"
addBtn.style.border="none"

addBtn.onclick=function(){
    addproduct()
}


function addproduct(){
  const box= document.createElement("div")
  box.style.background="tomato"
  box.style.padding ="50px"
  box.style.display= "block"
  box.style.color="white"
  container.appendChild(box)
  box.innerHTML=`name =${nameProduct.value} ,<br>
  price: ${price.value} `
}

