let heading1=document.getElementById('greeting');
heading1.textContent='Hi I am Tamoli!';
console.log(heading1);

let para1= document.getElementById('intro');
para1.style.color = 'purple';
para1.style.fontsize='18px';
console.log(para1);
let tasks=document.querySelectorAll(".task");
tasks.forEach(p=>p.style.fontStyle="italic");
tasks[1].style.backgroundColor="lightblue";
console.log(tasks);

let image=document.getElementById('buddhaImage');
image.src='buddha2.jpg';
console.log(image);
let caption=document.getElementById("caption");
caption.textContent="Buddha image2";
caption.style.color="teal";
console.log(caption);
let books=["Book A","Book B","Book C","Book D","Book E"];
let list=document.getElementById("bookList");
for(let i=0;i<books.length;i++){
   let li= document.createElement("li");
    li.textContent=books[i];
    list.appendChild(li);
}
    let table = document.getElementById("multiplicationTable");

// Header row
let headerRow = document.createElement("tr");

let th1 = document.createElement("th");
th1.textContent = "Number";

let th2 = document.createElement("th");
th2.textContent = "x5 Result";
headerRow.appendChild(th1);
headerRow.appendChild(th2);

table.appendChild(headerRow);
for (let i = 1; i <= 10; i++) {
    let row = document.createElement("tr");

    let col1 = document.createElement("td");
    col1.textContent = i;

    let col2 = document.createElement("td");
    col2.textContent = i * 5;

    row.appendChild(col1);
    row.appendChild(col2);

    table.appendChild(row);
}

// Loop