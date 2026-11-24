let amount = document.getElementById("amount");
let tip = document.getElementById('tip');
let button = document.getElementById('button');
let total = document.getElementById('total');

button.addEventListener('click', ()=>{
    let ntotal=Number(amount.value)+ Number(amount.value*tip.value/100);
    let tamount = document.createElement('p');
    tamount.textContent = ntotal;
    total.appendChild(tamount);
})