// const heading=document.getElementById('test');
// console.log(heading);
// console.log(heading.innerText='Hello kcc');
// heading.style.color='red';
// btn.innerText='submit';
// btn.style.backgroundColor='yellow';
// btn.disabled=true;
btn.addEventListener('click',function(){    
    btn.innerText='clicked';
    btn.disabled=true;
    btn.style.backgroundColor='white';
    body.style.backgroundColor='black';
    body.style.color='white';
});