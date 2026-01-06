


let randomnumber=Math.floor(Math.random()*100)+1;
let attempts=0; 

const guessinput=document.getElementById("guessinput")
const checkbtn=document.getElementById('checkbtn')
const resetbtn=document.getElementById("resetbtn")
const massege=document.getElementById('massage')
const userattempts=document.getElementById('attempts')

checkbtn.addEventListener('click',()=>{
userguess=Number(guessinput.value)
attempts++

if(!userguess||userguess>100||userguess<1){
    massege.textContent='Please enter a valid input between 1 to 100! '
    massege.style.color="orange"
    return;
    
}
if(userguess==randomnumber){
    masssege.textContent=`correct the number was ${randomnumber}`
     massege.style.color="blue"
     checkbtn.disabled=true;
}else if(userguess>randomnumber){
 massege.textContent='Too high! Try again'
 massege.style.color="yellow"
}
else{
    massege.textContent='Too low! Try again'
    massege.style.color="red"
}

userattempts.textContent=`Attempt:${attempts}`
userattempts.style.color="white";
guessinput.value=""
guessinput.focus()

}) 

resetbtn.addEventListener('click',()=>{
    randomnumber=Math.floor(Math.random()*100)+1
    attempts=0;
    massege.textContent="";
    checkbtn.disabled=false;
    guessinput.value="";
    guessinput.focus()
})
const sound =new Audio("click.mp3");
button.addEventListener('click',()=>sound.play());

