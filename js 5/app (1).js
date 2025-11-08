
var atmAmount = 80000;

var pin = 1243;
var userPin = prompt("Enter your pin");
if ( userPin == pin) {
    var salary = +prompt("Enter amount")
    var withdraw = +prompt("Enter amount to withdraw")
   if(salary > withdraw && withdraw < atmAmount) {
    alert("Transaction completed")
    alert(salary - withdraw+" Amount remainig")
   }else if(atmAmount < withdraw && withdraw > salary){
   alert("Not enough money in ATM")
   }else if(salary < withdraw){
   alert("Transaction insufficient")
   }

}else {
    alert("invalid pin")
} 
