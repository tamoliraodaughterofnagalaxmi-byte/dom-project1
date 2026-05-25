const inputu=document.querySelector(".text");
const button=document.querySelector(".check");
const result=document.querySelector(".hidden");
button.addEventListener("click",()=>{
  let userInput=inputu.value.trim();//taking input from user&remove spaces
let cleanstr=userInput.toLowerCase().replace(/[^a-z0-9]/g,
  "");//removing everything except letters//remove the unwanted char//"/[...]" defines character set//^ means inside a char set ie NOT
  //matches any lowercase letter from a to z or any digit from 0-9//g for global flag means to find all matches in the string,donot stop at first one//replacement string
let lower=cleanstr.toLowerCase()//just holding in other variable //actually does not needed
let reverse=[...lower].reverse().join("");//for ex:cat it breaks as ['c','a'.'t']//reversing//joins together
result.classList.remove("hidden");
if(cleanstr===reverse && cleanstr !== ""){
  result.innerText=`${userInput} is a palindrome \u{1F389}`;
 result .classList.add("palindrome"); //it adds a css classname to result box
}
else{
    result.innerText=`${userInput} is not a palindrome \u{1F61E}`;
    result.classList.add("not_palindrome");

}

});

