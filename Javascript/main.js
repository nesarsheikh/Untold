let numberofGuess =4;
let pizzaSize;
if(numberofGuess<=2){
    pizzaSize = "small";
}else if(numberofGuess<=5){
    pizzaSize = "medium";
}else{
    pizzaSize = "large";
}
console.log (pizzaSize);