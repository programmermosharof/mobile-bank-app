// ============================= Cashout Section ============================
// ==========================================================================

document.getElementById('cashout-btn').addEventListener('click', function(){
      
      // 1: ============== Get The Agent Number & Validate ==============
      const cashoutNumber = getValueFormInput("cashout-number");

      if(cashoutNumber.length != 11){
         showInputError('cashout-number', 'Please enter a valid 11 digit number');
         return;
      } else {
         clearInputError('cashout-number');
      }

      //2: ============== Cashout Amount ==============
      const cashoutAmount = getValueFormInput('cashout-amount');

      if(!cashoutAmount || cashoutAmount <= 0){
         showInputError('cashout-amount', 'Please enter a valid amount');
         return;
      } else {
         clearInputError('cashout-amount');
      }

      // 3: ===== Get The Current Balance ==============
      const currentBalance = getBalance();

      // 4: ===== Calculate new Balance ==============
      const newBalance = currentBalance - Number(cashoutAmount);

      if(newBalance < 0){
         showInputError('cashout-amount', 'Insufficient balance');
         return;
      }

      // 5: ===== Get The Pin Verify ==============
      const pin = getValueFormInput("cashout-pin");

      if(pin === "1234"){
         clearInputError('cashout-pin');
         showSuccess('Cashout Complete! 💸');
         setBalance(newBalance);

         // ======= History Container ========
         const history = document.getElementById('history-container');
         const newHistory = document.createElement('div');
         newHistory.innerHTML = `
         <div class="history-card p-4 bg-white rounded-2xl shadow flex justify-between items-center">
            <div>
               <p class="font-bold">Cashout</p>
               <p class="text-sm text-neutral/50">${cashoutNumber}</p>
               <p class="text-xs text-neutral/40">${new Date().toLocaleDateString()}</p>
            </div>
            <p class="text-red-500 font-bold">-$${cashoutAmount}</p>
         </div>`;
         history.append(newHistory);

      } else {
         showInputError('cashout-pin', 'Incorrect pin number');
         return;
      }

});


// ============================= Transfer Money Section ============================
// =================================================================================

document.getElementById('transfer-btn').addEventListener('click', function(){
      
      // 1: ============== Get The Number & Validate ==============
      const transferNumber = getValueFormInput("transfer-number");

      if(transferNumber.length != 11){
         showInputError('transfer-number', 'Please enter a valid 11 digit number');
         return;
      } else {
         clearInputError('transfer-number');
      }

      // 2: ============== Transfer Money Amount ==============
      const transferAmount = getValueFormInput('treansfer-amount');

      if(!transferAmount || transferAmount <= 0){
         showInputError('treansfer-amount', 'Please enter a valid amount');
         return;
      } else {
         clearInputError('treansfer-amount');
      }

      // 3: ===== Get The Current Balance ==============
      const currentBalance = getBalance();

      // 4: ===== Calculate new Balance ==============
      const newBalance = currentBalance - Number(transferAmount);

      if(newBalance < 0){
         showInputError('treansfer-amount', 'Insufficient balance');
         return;
      }

      // 5: ===== Get The Pin Verify ==============
      const pin = getValueFormInput("transfer-pin");

      if(pin === "1234"){
         clearInputError('transfer-pin');
         showSuccess('Transfer Complete! 🚀');
         setBalance(newBalance);

         // ======= History Container ========
         const history = document.getElementById('history-container');
         const newHistory = document.createElement('div');
         newHistory.innerHTML = `
         <div class="history-card p-4 bg-white rounded-2xl shadow flex justify-between items-center">
            <div>
               <p class="font-bold">Transfer Money</p>
               <p class="text-sm text-neutral/50">${transferNumber}</p>
               <p class="text-xs text-neutral/40">${new Date().toLocaleDateString()}</p>
            </div>
            <p class="text-red-500 font-bold">-$${transferAmount}</p>
         </div>`;
         history.append(newHistory);

      } else {
         showInputError('transfer-pin', 'Incorrect pin number');
         return;
      }

});


// ============================= Pay Bill Section ============================
// ==========================================================================

document.getElementById('pay-bill-btn').addEventListener('click', function(){

      // 1: ============== Select Account Validate ==============
      const payBill = getValueFormInput('pay-bill-account');

      if(payBill == 'Select Back'){
         showInputError('pay-bill-account', 'Please select a pay bill account');
         return;
      } else {
         clearInputError('pay-bill-account');
      }

      // 2: ============== Get The Number & Validate ==============
      const payNumber = getValueFormInput("pay-number");

      if(payNumber.length != 11){
         showInputError('pay-number', 'Please enter a valid 11 digit number');
         return;
      } else {
         clearInputError('pay-number');
      }

      // 3: ============== Amount ==============
      const payAmount = getValueFormInput('pay-amount');

      if(!payAmount || payAmount <= 0){
         showInputError('pay-amount', 'Please enter a valid amount');
         return;
      } else {
         clearInputError('pay-amount');
      }

      // 4: ===== Get The Current Balance ==============
      const currentBalance = getBalance();

      // 5: ===== Calculate new Balance ==============
      const newBalance = currentBalance - Number(payAmount);

      if(newBalance < 0){
         showInputError('pay-amount', 'Insufficient balance');
         return;
      }

      // 6: ===== Get The Pin Verify ==============
      const pin = getValueFormInput("pay-pin");

      if(pin === "1234"){
         clearInputError('pay-pin');
         showSuccess('Pay Bill Complete! 🧾');
         setBalance(newBalance);

         // ======= History Container ========
         const history = document.getElementById('history-container');
         const newHistory = document.createElement('div');
         newHistory.innerHTML = `
         <div class="history-card p-4 bg-white rounded-2xl shadow flex justify-between items-center">
            <div>
               <p class="font-bold">Pay Bill - ${payBill}</p>
               <p class="text-sm text-neutral/50">${payNumber}</p>
               <p class="text-xs text-neutral/40">${new Date().toLocaleDateString()}</p>
            </div>
            <p class="text-red-500 font-bold">-$${payAmount}</p>
         </div>`;
         history.append(newHistory);

      } else {
         showInputError('pay-pin', 'Incorrect pin number');
         return;
      }

});