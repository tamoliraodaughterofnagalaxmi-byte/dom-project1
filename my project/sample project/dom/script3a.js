window.deleteTask=(id)=>{   //when X is clicked//window is used becoz inline event at line 58 which is global so used .
    tasks=tasks.filter(t=>t.id !==id);//keep the task if its id does not match with the id which we want to delete
   saveToLocalStorage();
    renderTasks();
};
window.toggleTask=(id)=>{  //whathappens when a user clicks a checkbox
    const task=tasks.find(t=>t.id===id);
    if(task){//find the task in our array
    task.completed=!task.completed; //if completed was false (incomplete),it becomes true

    renderTasks();
    }
};
const work=document.querySelector(".text");
const add=document.querySelector(".add");
const para=document.querySelector(".para");
const all=document.querySelector(".all");
const active=document.querySelector(".active");
const completed=document.querySelector(".completed");
const textfield=document.querySelector(".textfield");
const last=document.querySelector(".last");

let tasks=[];//all tasks stored in an array

let currentFilter='all' ; //tracks which button is active//default vlaue
add.addEventListener("click",()=>{     //adding a task
    let items=work.value.trim();  //to cut accidental emoty spaces
    if( items !==""){
        const newtask={    //add to data array//ccreated dynamically ehen everytime user adds a list//creating an obj will turn text into organized data that the browser can track
            text:items,    //holds the actual text content like learn js
            completed:false,  //representing the status of the task//when a user completes task then it is true but its default value is false
            id:Date.now()//without id ,if  2 tasks with same text if we said to del 1 then it may delete both

        };
    
        tasks.push(newtask);
         work.value="";
        para.style.display="none";
        saveToLocalStorage();
          renderTasks();
     } //browser does not know when array changes//redraw lists based on what is in my array
       });  
    
       function renderTasks(){
    textfield.innerHTML="";
    let filterList=[];  //temporary variable//separates the data ur storing and the data ur showing//if it does not exist u permanently deletes the completed tasks 
    if(currentFilter==='active'){
        filterList=tasks.filter(t=>t.completed===false); //it updates the temporary workspace list to only include tasks completed is not true
    }
    else if(currentFilter==='completed'){
        filterList=tasks.filter(t =>t.completed===true); //checks if the user clicks the completed oor not
    }
    else{
        filterList=tasks;
    }
    //if currentfilter is all,it is actually tasks
     filterList.forEach((n) =>{ //take every single obj inside filtered list 
    //and n is the temporary name for array of tasks.if task list has 3 items it run 3 times
        let div=document.createElement("div");// this is the  individual box where the typedwork is appear in textfield
       div.className="task-row";
       div.innerHTML=`<input type="checkbox" ${n.completed ?"checked":""} onclick="toggleTask(${n.id})"><span class="${n.completed ? 'striked':''}">${n.text}</span> <button class="del-btn" onclick="deleteTask(${n.id})">X</button>`;
       textfield.appendChild(div);
        //asks the specific task is completed if yes it writes the check mark if no it leaves empty in the checkbox               
    //this tells the browser ,the moment the user clicks the checkbox,run the toggletask function and pass it this id number so it  knows which task is cheked
       //apply css striked styled if   task is completed
       //actual text of task like buy milk  
       //delete symbol
       //if user clicks the X symbol then  instantly run the deletetask function and pass it this specific id so js knows which need to delete             
      //let newlist=document.createElement("li");
      //newlist.textContent=
    });
    last.innerHTML=`${tasks.length} items left <span class="span">clear completed</span>`;
}
all.addEventListener("click",()=>{  //when all clicked 
    currentFilter='all';
    renderTasks();
});

active.addEventListener("click",()=>{  //when all clicked 
    currentFilter='active';
    renderTasks();
});
completed.addEventListener("click",()=>{  //when all clicked 
    currentFilter='completed';
    renderTasks();
});
function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadFromLocalStorage() {
    const stored = localStorage.getItem('tasks');
    if (stored) {
        tasks = JSON.parse(stored);
    }
}
loadFromLocalStorage()
renderTasks();





    


