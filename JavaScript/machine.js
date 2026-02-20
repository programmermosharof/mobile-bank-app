// Machine id ==> Input Value 
function getValueFormInput(id){
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id ,value);
    return value;

}
// Machine > Balance 
function getBalance(){
    const balanceElement = document.getElementById('balance');
    const balance = balanceElement.innerText;
    console.log('Current Balance:', Number(balance));
    return Number(balance)

}

// Machine > Balance Update
function setBalance(amount){
    const balanceElement = document.getElementById('balance');
    balanceElement.innerText = amount;
}


// Machine ID > Hide All > Show ALL
function showOnly(id){
   const addMoney = document.getElementById('add-money');
   const cashout = document.getElementById('cashout');
   const history = document.getElementById('history');
   const transfer = document.getElementById('transfer-money');
   const coupon = document.getElementById('get-bonus');
   const payBill = document.getElementById('pay-bill')
   


    // All Content Hide 
    addMoney.classList.add('hidden');
    cashout.classList.add('hidden');
    history.classList.add('hidden');
    transfer.classList.add('hidden')
    coupon.classList.add('hidden')
    payBill.classList.add('hidden')
    
    //  Click Button then Show Content
    const Selected = document.getElementById(id);
    Selected.classList.remove('hidden');


}























// ========= Input er niche error/success message dekhao =========
function showInputError(inputId, message) {
    const input = document.getElementById(inputId);
    
    // Purano message thakle remove koro
    const existing = document.getElementById(inputId + '-msg');
    if(existing) existing.remove();
    
    // Red border
    input.classList.add('border-2', 'border-red-400');
    
    // Error message create
    const msg = document.createElement('p');
    msg.id = inputId + '-msg';
    msg.className = 'text-red-500 text-sm mt-1 ml-2';
    msg.innerText = '⚠️ ' + message;
    
    input.insertAdjacentElement('afterend', msg);
}

function clearInputError(inputId) {
    const input = document.getElementById(inputId);
    input.classList.remove('border-2', 'border-red-400');
    const existing = document.getElementById(inputId + '-msg');
    if(existing) existing.remove();
}

// ========= Majhkane Success Popup =========

function showSuccess(message) {
    const popup = document.createElement('div');
    popup.className = 'fixed inset-0 flex items-center justify-center z-50 bg-black/30';
    popup.innerHTML = `
    <div class="bg-white rounded-3xl p-8 mx-5 text-center shadow-2xl animate-bounce-once">
        <div class="text-5xl mb-4">✅</div>
        <h3 class="text-xl font-bold text-neutral mb-2">Success!</h3>
        <p class="text-neutral/60 mb-6">${message}</p>
        <button onclick="this.closest('.fixed').remove()" 
                class="btn btn-primary rounded-full px-8">OK</button>
    </div>`;
    document.body.appendChild(popup);
}