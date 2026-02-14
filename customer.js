//Global Declaration
var arr_customer=[];
var varId=document.getElementById('txtId');
var varName=document.getElementById('txtName');
var varAddress=document.getElementById('txtAddress');
var varMobileNo=document.getElementById('txtMobileNo');


///Events
function btnAdd_Click(){
    let id=parseInt(varId.value);
    let name=varName.value;
    let address=varAddress.value;
    let mobileNo=varMobileNo.value;
    addCustomer(id,name,address,mobileNo);
    alert('Customer Manage Added Successfully');
}
// function btnAdd_Click(){
//     let id=parseInt(varId.value);
//     let name=varName.value;
//     let address=varAddress.value;
//     let mobileNo=varMobileNo.value;
//     Searchcustomer(id,name,address,mobileNo);
//     alert('Customer Manage Added Successfully');
// }
// function btnAdd_Click(){
//     let id=parseInt(varId.value);
//     let name=varName.value;
//     let address=varAddress.value;
//     let mobileNo=varMobileNo.value;
//     delete(id,name,address,mobileNo);
//     alert('Customer Manage Added Successfully');
// }
// function btnAdd_Click(){
//     let id=parseInt(varId.value);
//     let name=varName.value;
//     let address=varAddress.value;
//     let mobileNo=varMobileNo.value;
//     modify(id,name,address,mobileNo);
//     alert('Customer Manage Added Successfully');
// }


///Normal Function
function addCustomer(id,name,address,mobileNo)
{
    let obj_Cus={id:id,name:name,address:address,mobileNo:mobileNo};
    arr_customer.push(obj_Cus);
}