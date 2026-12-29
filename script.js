let count = 0;
const curr = document.getElementById("count");
const incBtn = document.getElementById("inc");
const decBtn = document.getElementById("dec");
const resetBtn = document.getElementById("reset");
incBtn.addEventListener("click", function () {
    count++;
    curr.textContent = count;
    if(count>0){
        curr.style.color = "green";
    }
    else if(count===0){
        curr.style.color = "black";
    }
})
decBtn.addEventListener("click", function () {
    count--;
    curr.textContent = count;
    if(count<0){
        curr.style.color = "Red";
    }
    else if(count===0){
        curr.style.color = "black";
    }
})
resetBtn.addEventListener("click", function () {
    count = 0;
    curr.textContent = count;
    curr.style.color = "black";
})