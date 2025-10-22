let age = prompt("Enter a age");
let memberShip = prompt("Enter a membership")
let total = prompt("Enter a total purchase amount")


if(age > 18 && memberShip === "gold"){
    console.log("20% discount")
}else if(memberShip === "silver " && total > 5000){
    console.log('10% discount')
}else if(total > 10000){
    console.log("5% discount")
}else if(total < 10000){
    console.log("no discount mile")
}else{
    console.log("Sorry, online shopping allowed for adults only!")
}