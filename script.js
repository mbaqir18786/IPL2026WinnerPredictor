var arr = [
{
    team : 'RCB',
    Primary : 'Red',
},

{
    team: 'MI',
    Primary : 'Blue',
},

{
    team: 'CSK',
    Primary: 'Yellow',
},

{
    team: 'RR',
    Primary:'pink',
}

]

let btn = document.querySelector('button');
let h1 = document.querySelector('#h1');
let box = document.querySelector('div')
btn.addEventListener('click',function(){
    var win = arr[Math.floor(Math.random()*arr.length)];
    h1.innerHTML= win.team;
    box.style.backgroundColor= win.Primary;
}
);