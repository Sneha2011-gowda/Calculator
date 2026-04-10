let one = document.getElementById("one")
let two = document.getElementById("two")
let three = document.getElementById("thr")
let four = document.getElementById("fou")
let five = document.getElementById("fiv")
let six = document.getElementById("six")
let seven = document.getElementById("sev")
let eight = document.getElementById("eig")
let nine = document.getElementById("nin")
let zero = document.getElementById("zero")
let dzero = document.getElementById("dzero")
let add = document.getElementById("add")
let sub = document.getElementById("sub")
let mul = document.getElementById("mul")
let division = document.getElementById("divi")
let point = document.getElementById("point")
let equal = document.getElementById("eq")
let del = document.getElementById("del")
let ac = document.getElementById("ac")
let inp = document.getElementById("inp")

one.addEventListener("click",()=>{
    inp.value += 1
})
two.addEventListener("click",()=>{
    inp.value += 2
})
three.addEventListener("click",()=>{
    inp.value += 3
})
four.addEventListener("click",()=>{
    inp.value += 4
})
five.addEventListener("click",()=>{
    inp.value += 5
})
six.addEventListener("click",()=>{
    inp.value += 6
})
seven.addEventListener("click",()=>{
    inp.value += 7
})
eight.addEventListener("click",()=>{
    inp.value += 8
})
nine.addEventListener("click",()=>{
    inp.value += 9
})
zero.addEventListener("click",()=>{
    inp.value += 0
})
dzero.addEventListener("click",()=>{
    inp.value += "00"
})
point.addEventListener("click",()=>{
    inp.value += "."
})
add.addEventListener("click",()=>{
    inp.value += "+"
})
sub.addEventListener("click",()=>{
    inp.value += "-"
})
mul.addEventListener("click",()=>{
    inp.value += "*"
})
division.addEventListener("click",()=>{
    inp.value += "/"
})
del.addEventListener("click",()=>{
    inp.value = inp.value.slice(0,-1)
})
ac.addEventListener("click",()=>{
    inp.value = ""
})
equal.addEventListener("click",()=>{
    inp.value = eval(inp.value)
})
