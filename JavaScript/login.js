// document.getElementById("login-btn").addEventListener('click', function(){
//     // 1: ============== Get The Mobile Number Input ==============
//     const numberInput =document.getElementById('input-number');
//     const contactNumber = numberInput.value;
    
//     // 2: ============== Get The Pin Input ==============

//     const pinInput = document.getElementById('input-pin');
    
//     const checkPin = pinInput.value;

//     // ============== check Mobile number and pin Number ==============

//     if(contactNumber === '01978962383' && checkPin === '1234'){
//         alert('Your Login Successfully complete ');

//         window.location.assign("home.html");    
//     }else{
//         alert('Yor Password is Wrong')
//         return;
//     }

// })



// ========= Helper Functions for Login =========
function showLoginError(inputId, message) {
    const input = document.getElementById(inputId);
    const existing = document.getElementById(inputId + '-msg');
    if(existing) existing.remove();
    input.classList.add('border-2', 'border-red-400');
    const msg = document.createElement('p');
    msg.id = inputId + '-msg';
    msg.className = 'text-red-500 text-sm mt-1 ml-2';
    msg.innerText = '⚠️ ' + message;
    input.insertAdjacentElement('afterend', msg);
}

// ========= Login Button =========
document.getElementById("login-btn").addEventListener('click', function(){

    const contactNumber = document.getElementById('input-number').value;
    const checkPin = document.getElementById('input-pin').value;

    // Number validate
    if(contactNumber.length != 11){
        showLoginError('input-number', 'Please enter a valid 11 digit number');
        return;
    }

    // Pin validate
    if(checkPin.length != 4){
        showLoginError('input-pin', 'Please enter a valid 4 digit pin');
        return;
    }

    // Check credentials
    if(contactNumber === '01978962383' && checkPin === '1234'){
        window.location.assign("home.html");
    } else {
        showLoginError('input-pin', 'Wrong number or pin, please try again');
    }
});