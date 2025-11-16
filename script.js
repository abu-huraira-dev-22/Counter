let value = document.getElementById("value");
let increaseBtn = document.getElementById("increase");
let resetBtn = document.getElementById("reset");
let decreaseBtn = document.getElementById("decrease");
let count = 0;
const increase = () => {
  count++;
  value.textContent = count;
};

const decrease = () => {
  if (value.textContent > 0) {
    count--;
    value.textContent = count;
  }
};

const reset = ()=>{
    count = 0
    value.textContent = count
}
