function calculateGrade(score){
if(score>=90){
     return "a";
}
else if(score>=80){
     return "b";
}
else if(score>=70){
    return "c";
}
else if (score>=60){
    return "d";
}
else{
     return "F";
}
}
let grade = calculateGrade(80)
console.log(grade);
console.log(calculateGrade(70));