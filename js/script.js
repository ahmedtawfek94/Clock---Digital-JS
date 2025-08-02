let date = document.getElementById('Date')
let hours = document.getElementById('hours')
let min = document.getElementById('min')
let sec = document.getElementById('sec')
function clock() {
    // Decleration Month - Days....
    let monthNames = ['January','February','March','April','June','July','August','Septemper','October','Novamber','December'],
        dayNames = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday'];
    // Date........
    let today = new Date();
    date.innerHTML = dayNames[today.getDay()] + ' ' + today.getDate() + ' ' + monthNames[today.getMonth()] + ' ' + today.getFullYear()
    // Clock.......
    let h = today.getHours();
    let m = today.getMinutes();
    let s = today.getSeconds();
    let day = h < 11 ? 'AM' : 'PM'
    h = h < 10 ? '0'+h : h;
    m = m < 10 ? '0'+m : m;
    s = s < 10 ? '0'+s : s;
    // Output......
    hours.innerHTML = h;
    min.innerHTML = m;
    sec.innerHTML = s +' '+ day;
}
setInterval(clock,1000)