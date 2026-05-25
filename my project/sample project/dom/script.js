
let mainHeading = document.getElementById('mainHeading');
mainHeading.textContent = 'welcome  to  dom';
console.log(mainHeading);
let para1= document.getElementById('para');
para1.style.color = 'green';
console.log(para1);
let information=document.getElementById('info').innerHTML='<strong>this is bold text now</strong>'
console.log(information);
let allp=document.querySelectorAll('.note').forEach(p=> p.style.fontStyle='italic');
console.log(allp);
let newp=document.getElementById('container');
newp.innerText=newp.innerText + "\nthis paragraph was added using js";

console.log(newp)
let image=document.getElementById('buddhaImage');
image.src='buddha2.jpg';
console.log(image);
let heading2=document.getElementById('main-heading').innerHTML='welcome <span>student</span>';

console.log(heading2);
 let para2=document.getElementsByClassName('description');
 para2[0].textContent='DOM is powerful';
para2[0].style.color='blue';
console.log(para2);
let button=document.querySelectorAll('.bt');
button[1].innerText='clicked';
console.log(button);
let span=document.querySelector('div span');
console.log(span.innerText);
console.log(span.textContent);
let table=document.createElement("table")
let cellnumber=1;
for( let i=1;i<=5;i++){ //rows
    let row=document.createElement("tr");
   for( let j=1;j<=5;j++){
    let data=document.createElement("td");
    data.textContent=cellnumber;
    cellnumber++;
    row.appendChild(data)
   }
   table.appendChild(row)
}

document.body.appendChild(table);





