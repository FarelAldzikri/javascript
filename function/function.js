console.log("Function without parameter no return");
function helloworld(){
    console.log("Hello World");
}
helloworld();

console.log("Function without parameter and return");
function number(){
    return 10;
}
let temp = number();
console.log(number());
console.log(temp);

console.log("Function without parameter and return");
function additional(num1, num2){
    return num1 + num2;
}

temp = additional(5, 5);
console.log(temp);

function multiply(num1, num2){
    return num1 / num2;
}

function calculator(operator, num1, num2){
    return operator(num1, num2);
}

temp = calculate("division", 10, 2);

console.log("Arrow Function");
const message = (nama, lokasi) => {
    console.log(`Hello ${nama}, Lokasi kamu saat ini ${lokasi}`)
}

message("Ebenhaezer", "Bekasi");


