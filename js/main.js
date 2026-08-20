



function getdate(){

var doller =document.getElementById("doller").value ;
var result =document.getElementById("result");
result.innerHTML= doller *50;


if ( doller==""){
    result.innerHTML='Enter Value'
return false;
}else if(isNaN(doller)){
    result.innerHTML='Enter number'
    return false;
}else if(doller<0){
    result.innerHTML='Enter Postive Number'
    return false;
}else if(doller==0){
    result.innerHTML='Enter Number Reather than Zero'
    return false;
}else{
    result.innerHTML= doller *50 +' Egyption Pound';
    return false;
}






}