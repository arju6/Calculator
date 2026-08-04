let display = document.getElementById('display');
const displayData=(data)=>{
    display.value += data;
}
const clearDisplay=()=>{
    display.value = '';
    display.placeholder='0';
}
const removeLastChar=()=>{
    display.value = display.value.slice(0, -1);
}

const displayResult=()=>{
   try{
     display.value = eval(display.value);
   }
   catch{
    display.value = '';
    display.placeholder='Error';
   }
   finally{

    }
}