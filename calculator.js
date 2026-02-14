// Event Handler Function code start from here (PL code start from here)
function bntPlus_click(){
    var no1=document.getElementById('txtNo1');
    var no2=document.getElementById('txtNo2');
    var result=document.getElementById('txtresult')
    var value_no1= parseInt(no1.value);
    var value_no2= parseInt(no2.value);
    var res=sum(value_no1,value_no2);
    result.value =res;
}


// Event Handler function code Ends here (PL  code Ends here)



// Normal Function code start from here (BLL code start from here)
function sum(no1,no2){
    var res=no1+no2;
    return res;
}
//
function minus(no1,no2){
    var res=no1-no2;
    return res;
}
// 
function multiply(no1,no2){
    var res=no1*no2;
    return res;
}
// 
function divide(no1,no2){
    var res=(no1/no2);
    return res;
}




// Normal function code Ends here (BLL  code Ends here)