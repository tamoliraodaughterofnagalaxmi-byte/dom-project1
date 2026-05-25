let  timeElement = document.getElementById("time")
let dateElement = document.getElementById("date")
let is24Hour=false ;//assumed
let toggleBtn=document.getElementById("toggle-btn")
function updateTime() {
    let now = new Date()   //create a live js date obj containing current yr,month,day,hr,min,sec
    
    let hours = now.getHours()  //extracts the current hour(returns a number from 0 to 23)
    let minutes = now.getMinutes()
    let seconds = now.getSeconds()  
    hours = hours.toString().padStart(2, "0")//if the hr is 1 it converts to 01 to become standard padstart is used,padstart only on strings 
    minutes = minutes.toString().padStart(2, "0")
    seconds = seconds.toString().padStart(2, "0")
    timeElement.textContent = `${hours}:${minutes}:${seconds}`

      let year = now.getFullYear()
    let month = (now.getMonth() + 1).toString().padStart(2, "0")//starts fro 0 so to get 12 months will add 1(calender month)
    let day = now.getDate().toString().padStart(2, "0")
   dateElement.textContent = `${day}-${month}-${year}`
    if (is24Hour==false) { //checks if th24hr mode is turned off//as we did above right so it executes
        hours = hours % 12 || 12  //converts to 12 hr
         const amPm = hours >= 12 ? "PM" : "AM"
           timeElement.textContent = `${hours}:${minutes}:${seconds} ${amPm}`  
        }
    else{
            timeElement.textContent = `${hours}:${minutes}:${seconds} `
        }
  
 toggleBtn.addEventListener("click",()=>{
if (is24Hour){
    toggleBtn.textContent="Switch  to 24-Hour";
    is24Hour=false
}
else{
    toggleBtn.textContent="Switch  to 12-Hour"; 
    is24Hour=true
}
updateTime()//calls one time//to immediately refresh the clock after changing mode//instead of this need to wait to display
 })
}
setInterval(updateTime,1000)//for every second clling the function