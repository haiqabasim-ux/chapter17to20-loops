
//Problem # 1 and 2
let multiarray=[];
multiarray[0]=[ 0, 1, 2, 3];
multiarray[1]=[ 1, 0, 1, 2];
let joinarray=multiarray[1].join(' ');
document.writeln(`<div><h1>Problem # 1 and 2</h1>${multiarray[0].join(' ')}<br>${multiarray[1].join(' ')}<br>${multiarray[1].reverse(multiarray[1]).join(' ')}</div>`);
//Task # 3
let count;
document.writeln(`<div><h1>Problem # 3</h1>`);
for( count=1;count<=10;count++){
  document.writeln(`
    ${count}<br>`);
  }
  document.writeln(`</div>`);
  
  
  //Task # 4 
  
let tablenumber=Number(prompt("Enter a Number to show its Multiplication table"));
let tablenumber2=Number(prompt("Enter Starting Length of Multiplication Table "));
let tablenumber3=Number(prompt("Enter Ending length of Multiplication Table "));
document.writeln(`<div><h1>Problem # 4</h1> <br><h1>Multiplication of Table is ${tablenumber} <br>Starting Length of Table is ${tablenumber2}<br> Ending Length of Table is ${tablenumber3}</h1><br>`);

for(let count2=tablenumber2;count2<=tablenumber3;count2++){
   document.writeln(`${tablenumber} x ${count2} = ${tablenumber*count2} <br>`);
    
}
document.writeln(`</div>`);
    

//Problem # 5
document.writeln(`<div><h1>Problem # 5</h1><br>`);
let fruits=["apple","banana","mango","orange","strawberry"];
for(let f=0; f < fruits.length;f++){ 
document.writeln(`${fruits[f]}<br>`);
}
document.writeln(`<br><br>`)
for(let i=0; i<fruits.length;i++){ 
document.writeln(`Element at index${i} is ${fruits[i]}<br>`);
}
document.writeln(`</div>`);
//problem # 6
document.writeln(`<div><h1>Problem # 6</h1><br><h1>Counting:</h1><br>`);
for(let count2=1;count2<=15;count2++){
    document.writeln(`${count2} ,`);  
}
document.writeln(`<br><br>Reverse Counting:<br><br>`);
for(count2=10;count2>=0;count2--){
  document.writeln(`${count2} ,`)
} 
document.writeln(`<br><br>Even Number:<br><br>`);

for(count2=0;count2<=20;count2+=2){
  document.writeln(`${count2} ,`);
}
document.writeln(`<br><br>Odd:<br><br>`);

for(count2=1;count2<20;count2+=2){
  document.writeln(`${count2} ,`);
}
document.writeln(`<br><br>Serices:<br><br>`);

for(count2=2;count2<=20;count2+=2){
  document.writeln(`${count2}K ,`);
}
document.writeln(`</div>`);
//task # 7
document.writeln(`<div><h1>Problem # 7</h1><br>`);
let b = ["cake", "apple pie", "cookie", "chips", "patties"];

let userInput = prompt("Welcome! What do you want to order?");
let found = false;

for (let e = 0; e < b.length; e++) {
    if (b[e].toLowerCase() === userInput.toLowerCase()) {
        found = true;
        document.writeln(userInput + " is available at index " + e + " in our bakery.");
        break;
    }
}

if (!found) {
    document.writeln("We are sorry. " + userInput + " is not available in our bakery.");
}
document.writeln(`</div>`);
//task # 8 
document.writeln(`<div><h1>Problem # 8</h1><br>`);
let l = [24, 53, 78, 91, 12];

let largest = l[0]; // assume first element is largest

for (let m = 1; m < l.length; m++) {
    if (l[m] > largest) {
        largest = l[m];
    }
}

document.writeln("Array items: " + l + "<br>");
document.writeln("The largest number is: " + largest);
document.writeln(`</div>`);

//task # 9 
document.writeln(`<div><h1>Problem # 9</h1><br>`);
for ( m = 1; m < l.length; m++) {
    if (l[m] < largest) {
        largest = l[m];
    }
}

document.writeln("Array items: " + l + "<br>");
document.writeln("The Smolist number is: " + largest);
document.writeln(`</div>`);
//task # 10 
document.writeln(`<div><h1>Problem # 10</h1><br>`);
for(count2=0;count2<=100;count2+=5){
  document.writeln(`${count2} ,`);
}

document.writeln(`</div>`);
//array ki length maloam karna
//document.writeln(fruits.length);
//flag veriable  break and countinu prectice
//let itsfound=false;
//for (let a=1; a<=20;a++){

    //if(a===10){
        
  //      break;
        //continue;
//document.writeln(`${a}`)

  //  } 
       //document.writeln(i)
//else if(a % 2===0){
  //  continue;
//document.writeln(a);
//}
//document.writeln(a);
//} 
//document.writeln(a);
//document.writeln(itsfound)