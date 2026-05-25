window.deletebookmark=(id)=>{     //when we create a del btn inside ``(foreach)the browser looks forfunction at the very top levelof script .if u cnnot find it nothing happens
    bookmarks=bookmarks.filter(t=>t.id !==id);
    saveToLocalStorage();
    renderbookmarks();
}

const input1=document.querySelector(".title");
const input2=document.querySelector(".url");
const input3=document.querySelector(".select");
const addbookmarkbtn=document.querySelector(".addbookmark");
const allbtn=document.querySelector(".all");
const workbtn=document.querySelector(".work");
const study=document.querySelector(".study");
const entertainment=document.querySelector(".entertainment");
const display=document.querySelector(".data");
let bookmarks=[];//to hold all marks
let currentFilter='all';  
function saveToLocalStorage() {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
}

function loadFromLocalStorage() {
    const stored = localStorage.getItem('bookmarks');
    if (stored) {
        bookmarks = JSON.parse(stored);
    }
}
loadFromLocalStorage();
renderbookmarks();
//holds only what matches to thecurrent category//to track that which category the user is currently in
addbookmarkbtn.addEventListener("click",()=>{
    let titleval=input1.value;    //read the values and create an obj
     let urlval=input2.value;
      let categoryval=input3.value;
      if(titleval !==""&& urlval !==""){
      let newbookmark={
        title:titleval,
        url:urlval,
        category:categoryval,
        id:Date.now()
      };
      bookmarks.push(newbookmark)
      input1.value="";
      input2.value="";
      renderbookmarks();
     saveToLocalStorage();
    } 

});
function renderbookmarks(){
    display.innerHTML="";     
    let filteredList=bookmarks;   //temporary copy of array
    if(currentFilter==='work'){
        filteredList=bookmarks.filter(n=>n.category==='work');  //create a temporary(filtered list)contains only work bookmarks
    }
    else if(currentFilter==='study'){
        filteredList=bookmarks.filter(n=>n.category==='study');
    }
    else if(currentFilter==='entertainment'){
    filteredList=bookmarks.filter(n=>n.category==='entertainment');
    }
    if(filteredList.length===0){   //array never eql to empty string
      display.innerHTML ="No bookmarks found";
    }
    else{
        filteredList.forEach((n)=>{  //to show the item of particular category 
             let div=document.createElement("div"); //creates a new html <div> element in memory for each individual bookmark
             div.className="bookmark-item";
              div. innerHTML=`<div class="bookmark-content"><a href="${n.url}" target="_blank" class="bookmark-link">${n.title}</a><span class="category-tag">${n.category}
                             </span></div>
                             <button class="delete" onclick="deletebookmark(${n.id})">delete</button>`;
                            // grabs the website address and drops into href attribute so that it links the woks//this inserts the text user actually and clicks on like googleas the link text
                              //the website name and places it between the <a> tag so the user sees text like google or github
          display.appendChild(div)
        });
    }
}
workbtn.addEventListener("click",()=>{
    currentFilter='work';
    renderbookmarks();
   }) ;

study.addEventListener("click",()=>{
    currentFilter='study';
    renderbookmarks();
   }) ;

allbtn.addEventListener("click",()=>{
    currentFilter='all';
    renderbookmarks();
   }) ;
entertainment.addEventListener("click",()=>{
    currentFilter='entertainment';
    renderbookmarks();
   }) ;


