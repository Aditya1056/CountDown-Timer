const minuteInputs = document.querySelectorAll('.minutes');
const secondInputs = document.querySelectorAll('.seconds');

const startBtn = document.querySelector('#start-btn');
const stopBtn = document.querySelector('#stop-btn');
const resetBtn = document.querySelector('#reset-btn');

let minutes = 0;
let seconds = 0;

let timer = null;

const inputHandler = (event, limit, next) => {

    let value = Number(event.target.value.trim()) % 10;

    if(!value || (value < 0 || value > limit)){
        value = 0;
    }

    event.target.value = value;
    if(next){
        event.target.blur();
        next.focus();
        next.selectionStart = 0;
        next.selectionEnd = next.value.length;
    }
}

const resetTimerHandler = (event) => {

    if(timer){
        clearInterval(timer);
        timer = null;
    }
    
    minutes = 0;
    seconds = 0;
    
    minuteInputs[0].disabled = false;
    minuteInputs[1].disabled = false;
    secondInputs[0].disabled = false;
    secondInputs[1].disabled = false;

    minuteInputs[0].value = 0;
    minuteInputs[1].value = 0;
    secondInputs[0].value = 0;
    secondInputs[1].value = 0;

    startBtn.disabled = false;
    stopBtn.disabled = true;
}

const startTimerHandler = (event) => {

    minutes = Number(minuteInputs[0].value + minuteInputs[1].value) ?? 0;
    seconds = Number(secondInputs[0].value + secondInputs[1].value) ?? 0;
    
    if(minutes === 0 && seconds === 0){
        return;
    }
    
    minuteInputs[0].disabled = true;
    minuteInputs[1].disabled = true;
    secondInputs[0].disabled = true;
    secondInputs[1].disabled = true;

    startBtn.disabled = true;
    stopBtn.disabled = false;

    timer = setInterval(() => {

        if(seconds === 0){

            if(minutes === 0){
                resetTimerHandler();
                return;
            }

            seconds = 59;
            minutes--;
            
        }
        else{
            seconds--;
        }

        minuteInputs[0].value = Math.floor(minutes / 10);
        minuteInputs[1].value = minutes % 10;
        secondInputs[0].value = Math.floor(seconds / 10);
        secondInputs[1].value = seconds % 10;
    }, 1000);
}

const stopTimerHandler = () => {
    
    if(minutes === 0 && seconds === 0){
        return;
    }
    
    if(timer){
        clearInterval(timer);
        timer = null;
    }
    
    minuteInputs[0].disabled = false;
    minuteInputs[1].disabled = false;
    secondInputs[0].disabled = false;
    secondInputs[1].disabled = false;

    startBtn.disabled = false;
    stopBtn.disabled = true;
}

minuteInputs[0].addEventListener('input', (event) => inputHandler(event, 5, minuteInputs[1]));
minuteInputs[1].addEventListener('input', (event) => inputHandler(event, 9, secondInputs[0]));
secondInputs[0].addEventListener('input', (event) => inputHandler(event, 5, secondInputs[1]));
secondInputs[1].addEventListener('input', (event) => inputHandler(event, 9));

startBtn.addEventListener('click',  startTimerHandler);
stopBtn.addEventListener('click', stopTimerHandler);
resetBtn.addEventListener('click', resetTimerHandler);
