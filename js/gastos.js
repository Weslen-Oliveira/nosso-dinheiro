let btn1 = document.getElementById('btnGastos');
let btn2 = document.getElementById('btnLimpar');
let res = document.getElementById('resp1');

btn1.addEventListener('click', () =>{
    res.innerText = 'Gastos: '
});
btn2.addEventListener('click', ()=>{
    res.innerText = ''
});