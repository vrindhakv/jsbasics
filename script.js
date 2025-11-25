document.write("Hello World")
console.log("This is a statement")
console.warn("warning")
console.error("Error")
//variable declaration
/*
these
are
comments
*/
//let const vap

let name1="vrindha"
 console.log(name1)
 
 let salary=60000
 console.log(salary)
 console.log(typeof(salary))
 salary=90000
 console.log(salary)
//const//
const pie=3.14
console.log(pie)
//cannot reassign a const value
// pi=3.14
//console.log(pi)
var isvalid=false
console.log(isvalid)
isvalid=true
console.log(isvalid)

let myage
console.log(myage)//undefined
console.log(180+200)
console.log(300-100)
console.log(25*2)
console.log(120/20)
console.log(10%5)//modules operator
console.log(5**2)//exponential operator
let a=10
let b=20
let c=a+b
console.log('sum of ${a} and ${b} is ${c}')
c=a++
console.log(c)
let d=++a
console.log(d)
let x=5
x=x+5
console.log(x)
let y=8
y=y+8
console.log(y)

//OR ||
//AND && 
// NOT !!

let flag1=true
let flag2=false
console.log(flag1=flag2)//false comparision
console.log(flag1===flag2)//value and type comparision
/*console.log((false1 !=false2)||(2<3))
console.log((false1 !=false2)&&(2<3))*/

//conditional statements
if(5>3){
    console.log("5 is greater then 3")
}
else if (5==3){
    console.log("5 is equal to 3")
}
else{
    console.log("5 is equal to 3")
}
let time=new Date().getHours()
console.log(time)
if(time<12){
    console.log("good morning")
}
else if(time <=18){
    console.log("good evening")
}
else{
    console.log("good night")
}
//loops
let sum=0
for(let i=0;i<1;i++){
    sum+=i
}console.log(sum)
let product=1
for(let i=0;i<=10;i++)
{
    product*=i

}
console.log(product)

//reference type
let student={
    name:"popi",
    age:20,
    hobby:"eating"
}
console.log(student)
console.log(student.name)
console.log(student.age)

let product1={
    name:"Hairclip",
    price:30,
    colour:"blue",
}
console.log(product1)
console.log(product1.name

)
//functions
//function definition
function add(){
    let a=10
    let b=20
    let c
    c=a+b
console.log(`sum of ${a}and ${b}is ${c}`)
}

//fuction cell
add()
function addnumbers(num1,num2)
{
    return num1+num2
}
let result=addnumbers(45,34)
console.log(result)
//array
let seasons=["winter","summer","rain"]
    console.log(seasons)
    for(let i=0;i<seasons.lenght;i++){
        console.log(seasons[i])
    }