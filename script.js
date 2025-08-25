const secondHand = document.querySelector(".second-hand");
const minuteHand = document.querySelector(".minute-hand");
const hourHand = document.querySelector(".hour-hand");
//
function setTime() {
  //get time
  const currentDate = new Date();
  const hour = currentDate.getHours();
  const minute = currentDate.getMinutes();
  const second = currentDate.getSeconds();
  //
  const secondDegree = `rotate(${second * 6 + 90}deg) `;
  const minuteDegree = `rotate(${minute * 6 + 90}deg) `;
  const hourDegree = `rotate(${
    (hour % 12) * 30 + (minute / 60) * 30 + 90
  }deg) `;
  //
  secondHand.style.transform = secondDegree;
  minuteHand.style.transform = minuteDegree;
  hourHand.style.transform = hourDegree;
}
setTime();
setInterval(setTime, 1000);
