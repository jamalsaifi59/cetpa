// Event Function 
function range_onchange(){
    var r=document.getElementById('id_red').value;
    var g=document.getElementById('id_green').value;
    var b=document.getElementById('id_blue').value;
    document.getElementById('color_headind').innerText='rgb('+r+','+g+','+b+')';
    ColorChangeOfElement(r,g,b);
}

// Global Code 
// Normal Function

 function ColorChangeOfElement(red,green,blue){
    var element=document.getElementById('firstdiv');
    element.style.backgroundColor='rgb('+red+','+green+','+blue+')';
 }