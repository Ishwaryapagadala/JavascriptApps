//event logic
function buttonresult{
    alert("hi");
}
let btnvalue=document.getElementById("Demo");
btnvalue.addEventListener("click",buttonresult);
function buttonresult1(){
    alert("hello")
}
let btnvalue1=document.getElementById("Demo1");
btnvalue.addEventListener("click",buttonresult1);
//dynamic logic
let info_val=document.getElementById("info");
const mouseOverres=()=> {
    info_val.style.color="yellow";
};
const mouseOutres=() => {
    info_val.style.color="";
};
info_val.addEventListener("mouseover",mouseOverres);
info_val.addEventListener("mouseover",mouseOverres);
//on input logic
let input_val = document.getElementById("fname");
let para_val = document.getElementById("sample");
const oninputResult = () => {
    let input_info = input_val.Value;
    para_val.textContent=input_info;
};
input_val.addEventListener("input",oninputResult);

