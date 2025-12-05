let currentDob;
const settingIconEl = document.getElementById("settingIcon");
const settingContentEl = document.querySelector(".settings-content");
const intialTextEl = document.getElementById("initialText");
const afterTextEl = document.getElementById("afterDOBBtnTxt");
const button = document.getElementById("dobButton");
const dobInputEl = document.getElementById("dobInput");

const yearEl = document.getElementById("year");
const monthEl = document.getElementById("month");
const daysEl = document.getElementById("day");
const HourEl = document.getElementById("hour");
const minuteEl = document.getElementById("minute");
const secondEl = document.getElementById("second");

let isDobopen = false;

const toggle = () => {
  settingContentEl.classList.toggle("hide");
  isDobopen = !isDobopen;
};

const setDobHandler = () => {
  const dobValue = dobInputEl.value;
  if (dobValue) {
    currentDob = new Date(dobValue);
    intialTextEl.classList.add("hide");
    afterTextEl.classList.remove("hide");

    // start updating every second after DOB is set
    setInterval(updateAge, 1000);
  } else {
    intialTextEl.classList.remove("hide");
    afterTextEl.classList.add("hide");
  }
};
const makeTwoDigit = (num) =>{
  return num > 9 ? num : `0${num}`;
}
const updateAge = () => {
  if (!currentDob) {
    console.log("DOB not set yet!");
    return;
  }

  const currentDate = new Date();
  const dateDifference = currentDate - currentDob;
  const year = Math.floor(dateDifference/(1000 * 60 * 60 * 24 * 365));
  const month = Math.floor(dateDifference/(1000 * 60 * 60 * 24 * 365)) % 12;
  const days  = Math.floor(dateDifference/(1000 * 60 * 60 * 24)) % 30;
  const hours = Math.floor(dateDifference/(1000 * 60 * 60)) % 24
  const minutes = Math.floor(dateDifference/(1000 * 60)) % 60
  const second = Math.floor(dateDifference/(1000)) % 60;
  
  yearEl.innerHTML = makeTwoDigit(year)
  monthEl.innerHTML = makeTwoDigit(month)
  daysEl.innerHTML = makeTwoDigit(days)
  HourEl.innerHTML = makeTwoDigit(hours)
  minuteEl.innerHTML = makeTwoDigit(minutes)
  secondEl.innerHTML = makeTwoDigit(second)
};

settingIconEl.addEventListener("click", toggle);
button.addEventListener("click", setDobHandler);
