const newYear = "1 jan 2026";

const daysEl = document.querySelector('#days');
const hoursEl = document.querySelector('#hours');
const minutesEl = document.querySelector('#minutes');
const secondsEl = document.querySelector('#seconds');

function countDown(){
    const currentDate = new Date();
    const newYearDate = new Date(newYear);

    const totalSecond = (newYearDate - currentDate) / 1000;

    const days = Math.floor(totalSecond / 3600 / 24);
    const hours = Math.floor(totalSecond / 3600 % 24);
    const minutes = Math.floor(totalSecond / 60 % 60) ;
    const seconds = Math.floor(totalSecond % 60);

    daysEl.innerHTML = formate(days) ;
    hoursEl.innerHTML = formate(hours);
    minutesEl.innerHTML = formate(minutes);
    secondsEl.innerHTML = formate(seconds);

    function formate(time){
        return time < 10 ? `0${time}` : time;
    }
}

countDown();

setInterval(countDown , 1000);