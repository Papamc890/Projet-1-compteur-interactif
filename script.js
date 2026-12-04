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
   }

})


decreaseBtn.addEventListener("click", function() {
    count = count - 1
    counter.textContent=  count
     updateColor();
})


resetBtn.addEventListener("click", function () {
    count = 0
    counter.textContent= count;
     updateColor();
})


const increaseFiveBtn = document.getElementById("increase-five");

increaseFiveBtn.addEventListener("click", function() {
    count = count + 5;
    counter.textContent = count;
    updateColor();
});







