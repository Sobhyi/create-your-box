let inputs=document.querySelectorAll('input');
let result=document.querySelector('.box_result');

let create=()=>{
let width = document.querySelector('.width').value;
let height=document.querySelector('.height').value;
let color=document.querySelector('.color').value;
let margin=document.querySelector('.margin').value;
let border = document.querySelector('.border').value


result .style.width = width+ "px";
result.style.height=height+ "px";
result.style.background=color;
result.style.margin=margin+ "px";
result.style.border=`${border}px black Solid`;

};

for(let i=0;i<inputs.length;i++){

    inputs[i].addEventListener('change',create);
    inputs[i].addEventListener('keyup',create);
}

