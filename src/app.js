import dayjs from 'dayjs' 
console.log(dayjs().format('YYYY/MMM/D/ddd  H:m'))
let time = document.querySelector('.time')
setInterval(function(){
    time.textContent = dayjs().format('YYYY/MMM/D/ddd  H:m s')
},1000)
