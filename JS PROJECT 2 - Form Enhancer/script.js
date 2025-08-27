const form = document.getElementById('inputForm')
const submitBtn = document.getElementById('submitBtn')

const inputs ={
    name:document.getElementById('inputName'),
    email:document.getElementById('inputEmail'),
    phone:document.getElementById('inputPhone'),
    amount:document.getElementById('inputAmount')
}

const error = {
    name:document.getElementById('namemsg'),
    email:document.getElementById('emailmsg'),
    phone:document.getElementById('phonemsg'),
    amount:document.getElementById('amountmsg')
}

inputs.name.addEventListener('input',e=>showMsg('name',validateName(e.target.value)))
inputs.email.addEventListener('input',e=>showMsg('email',validateEmail(e.target.value)))
inputs.phone.addEventListener('input',e=>{
    showMsg('phone',validatePhone(e.target.value))
})
inputs.amount.addEventListener('input',e=>{
    showMsg('amount',validateAmount(e.target.value))
})
form.addEventListener("input", checkForm);


function validateName(name){
    const val = name.trim();
    if(!val) return "Name is required"
    if(!/^[A-Za-z ]+$/.test(val)) return "Only letters & spaces are allowed"
    return ""
}

function validateEmail(email){
    const val = email.trim();
    if(!val) return "Email is required."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return "Invalid email format";
    return ""
}
function validatePhone(phone){
    const val = phone.trim();
    if(!val) return "Phone Number is required."
    if(val.length>10) return "Only 10 digits are allowed"
    if(!/\d{10}$/.test(val)) return "Only numbers are allowed."
    return ""
}   

function validateAmount(amount) {
  const val = amount.trim();
  if (!val) return "Amount is required";
  if (!/\d$/.test(val)) return "Only numbers are allowed";
  if (Number(val) <= 0) return "Must be greater than 0";
  return "";
}

function showMsg(key,value){
    error[key].innerText = value
}

function checkForm(){
    const nameErr   = validateName(inputs.name.value);
    const emailErr  = validateEmail(inputs.email.value);
    const phoneErr  = validatePhone(inputs.phone.value);
    const amountErr = validateAmount(inputs.amount.value);

    showMsg('name', nameErr);
    showMsg('email', emailErr);
    showMsg('phone', phoneErr);
    showMsg('amount', amountErr);

    const allValid = !nameErr && !emailErr && !phoneErr && !amountErr;
    submitBtn.disabled = !allValid;
}

