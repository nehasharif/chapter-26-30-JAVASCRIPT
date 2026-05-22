// problem 1 
letnum = Number(prompt("Enter a positive integer:"));
document.writeln(`<h2> Problem 1 <h2> <br>`);
document.writeln(`Number ${num} <br`);
document.writeln(`Round of value  ${Math.floor(num)} <br>`);
document.writeln(`floor value  ${Math.floor(num)} <br>`);
document.writeln(` Ceil value ${Math.ceil(num)}`);

// Problem 2
document.writeln(`<h2> Problem 2 <h2> <br>`);
letnum2 = Number(prompt('Enter Negative Integer'));
document.writeln(`Number ${num2} <br`);
document.writeln(`Round of value  ${Math.floor(num2)} <br>`);
document.writeln(`floor value  ${Math.floor(num2)} <br>`);
document.writeln(` Ceil value ${Math.ceil(num2)}`);

// Problem 3
document.writeln(`<h2> Problem 3 <h2> <br>`);

letabsnum = Number(prompt('Enter a Number'));
document.writeln(` absolute value ${Math.abs(absnum)}`);

// Problem 4
document.writeln(`<h2> Problem 4 <h2> <br>`);

letrandice = Math.floor(Math.random()  * 6) +1;
document.writeln(`Random Dice ${randice}`);

// Poblem 5

document.writeln(`<h2> Problem 5 <h2> <br>`);
letgame = Math.floor(Math.random() * 2) +1;
letcoin = (game === 2) ? "Heads" : "Tails";
document.writeln(`Random Dice ${coin}`);

// Problem 6
document.writeln(`<h2> Problem 6 <h2> <br>`);

letran2 = Math.floor(Math.random() * 100) + 1;
document.writeln(`Random Dice ${ran2}`);

// problem 7
document.writeln(`<h2> Problem 7 <h2> <br>`);

letweightinput = prompt('Enter your weight in kilogram');
lettotal = parseFloat(weightinput);
document.writeln(`The weight of user is ${total} kilogram `);

// Problem 8
document.writeln(`<h2> Problem 8 <h2> <br>`);

letlast2 = Number(prompt('Enter a number between 1 to 10'));
letlast3 = Math.floor(Math.random()*10)+1;
 if(last2 === last3){
    alert(`Congratulations`);
 }else{
        alert(`Enter a valid number`);
 }