let display=document.getElementById("input");
function calculate(value){
    display.value+=value;
}
function EvalAll(){
    display.value=eval(display.value);
}
function Clear(){
    display.value='';
}
function Delete(){
    display.value=display.value.slice(0,-1);
}