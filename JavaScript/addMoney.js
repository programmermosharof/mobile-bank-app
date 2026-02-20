// ============================= Add Money Section ============================
// ===========================================================================

document.getElementById("add-money-btn").addEventListener('click', function(){

      // 1: ========= Get Bank Account ===========
      const bankAccount = getValueFormInput('add-money-bank');

      if(bankAccount == 'Select Back'){
         showInputError('add-money-bank', 'Please select a bank');
         return;
      } else {
         clearInputError('add-money-bank');
      }

      // 2: ========= Get Bank Account Number ===========
      const accountNumber = getValueFormInput('add-money-number');

      if(accountNumber.length != 11){
         showInputError('add-money-number', 'Please enter a valid 11 digit account number');
         return;
      } else {
         clearInputError('add-money-number');
      }

      // 3: ========= Add Amount ===========
      const addAmount = getValueFormInput('add-money-amount');

      if(!addAmount || addAmount <= 0){
         showInputError('add-money-amount', 'Please enter a valid amount');
         return;
      } else {
         clearInputError('add-money-amount');
      }

      const currentBalance = getBalance();
      const newBalance = currentBalance + Number(addAmount);

      // 4: ===== Get The Pin Verify ==============
      const pin = getValueFormInput("add-money-pin");

      if(pin === "1234"){
         clearInputError('add-money-pin');
         showSuccess('Money Added Successfully! 💰');
         setBalance(newBalance);

         // ======= History Container ========
         const history = document.getElementById('history-container');
         const newHistory = document.createElement('div');
         newHistory.innerHTML = `
         <div class="history-card p-4 bg-white rounded-2xl shadow flex justify-between items-center">
            <div>
               <p class="font-bold">Add Money - ${bankAccount}</p>
               <p class="text-sm text-neutral/50">${accountNumber}</p>
               <p class="text-xs text-neutral/40">${new Date().toLocaleDateString()}</p>
            </div>
            <p class="text-green-500 font-bold">+$${addAmount}</p>
         </div>`;
         history.append(newHistory);

      } else {
         showInputError('add-money-pin', 'Incorrect pin number');
         return;
      }

});


// ============================= Get Bonus Section ============================
// ===========================================================================

document.getElementById('get-bonus-btn').addEventListener('click', function(){

      // 1: ========= Coupon Code ===========
      const couponCode = getValueFormInput('get-bonus-code');

      if(couponCode.length != 6){
         showInputError('get-bonus-code', 'Please enter a valid 6 digit coupon');
         return;
      } else {
         clearInputError('get-bonus-code');
      }

      // 2: ========= Coupon Code Check ===========
      if(couponCode === '123456'){
         const currentBalance = getBalance();
         const newBalance = currentBalance + 50;
         setBalance(newBalance);
         showSuccess('🎉 $50 Bonus Added!');

         // ======= History Container ========
         const history = document.getElementById('history-container');
         const newHistory = document.createElement('div');
         newHistory.innerHTML = `
         <div class="history-card p-4 bg-white rounded-2xl shadow flex justify-between items-center">
            <div>
               <p class="font-bold">Bonus Received 🎁</p>
               <p class="text-sm text-neutral/50">Coupon: ${couponCode}</p>
               <p class="text-xs text-neutral/40">${new Date().toLocaleDateString()}</p>
            </div>
            <p class="text-green-500 font-bold">+$50</p>
         </div>`;
         history.append(newHistory);

      } else {
         showInputError('get-bonus-code', 'Invalid coupon code');
      }

});