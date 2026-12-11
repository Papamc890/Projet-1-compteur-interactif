const counter = document.getElementById("counter");

const decreaseBtn = document.getElementById("decrease");

const increaseBtn = document.getElementById("increase");

const resetBtn = document.getElementById("reset");


let count = 0;


// Notre nouvelle fonction
function updateColor() {
    if (count > 0) {
        counter.style.color = "green";
    } else if (count < 0) {
        counter.style.color = "red";
    } else {
        counter.style.color = "#1e293b";
    }
}

increaseBtn.addEventListener("click", function () {

   if (count < 10) {
    count = count + 1;
     counter.textContent = count;
   updateColor();
   }else{
    console.log("limite atteint");
    
   }

})


decreaseBtn.addEventListener("click", function() {
    
    if (count > -10) {
       count = count - 1
    counter.textContent=  count
     updateColor();  
    }

    if (count <= -10) {
        console.log("Limite minimale atteinte !");
    }
   
})


resetBtn.addEventListener("click", function () {
    count = 0
    counter.textContent= count;
     updateColor();
})


const increaseFiveBtn = document.getElementById("increase-five");

increaseFiveBtn.addEventListener("click", function() {
    if (count + 5 <= 10) {
        count = count + 5;
    counter.textContent = count;
    updateColor();
    }else{
        console.log("Impossible de dépasser 10 !");
    }
});


const decreaseFiveBtn = document.getElementById("decrease-five");

decreaseFiveBtn.addEventListener("click", function () {
    if (count - 5 >= -10) {
    count = count - 5
    counter.textContent= count;
    updateColor(); 
    }else{
        console.log("Impossible de descendre en dessous de -10 !");
    }
   
})







