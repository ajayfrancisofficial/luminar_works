var accounts = [
    {
      acno: 1000, ac_type: "savings", balance: 5000, transactions: [
        { to: 1001, amount: 500, note: "ebill", method: "g-pay" },
        { to: 1002, amount: 600, note: "geto", method: "neft" },
        { to: 1003, amount: 100, note: "erchrge", method: "phone-pay" }
      ]
    },
    {
      acno: 1001, ac_type: "savings", balance: 6000, transactions: [
        { to: 1000, amount: 1000, note: "emi", method: "phone-pay" },
        { to: 1002, amount: 500, note: "geto", method: "neft" },
        { to: 1003, amount: 100, note: "erchrge", method: "phone-pay" }
 
      ]
    },
    {
      acno: 1002, ac_type: "current", balance: 8000, transactions: [
        { to: 1000, amount: 1000, note: "emi", method: "phone-pay" },
        { to: 1001, amount: 5000, note: "geto", method: "neft" },
        { to: 1003, amount: 100, note: "erchrge", method: "phone-pay" }
 
      ]
    },
    {
      acno: 1003, ac_type: "current", balance: 16000, transactions: [
        { to: 1000, amount: 1000, note: "emi", method: "phone-pay" },
        { to: 1002, amount: 500, note: "geto", method: "neft" },
        { to: 1001, amount: 100, note: "erchrge", method: "phone-pay" }
 
      ]
    },
 
  ]


// 1.Print all gpay transactions?
// console.log(accounts.map(i=>i['transactions']).flat().filter(i=>i['method']=='g-pay'));

// 2.print all transaction whose amount>3000?
// console.log(accounts.map(i=>i['transactions']).flat().filter(i=>i['amount']>3000));

// 3.print credit transaction of account 1002?
// console.log(accounts.map(i=>i['transactions']).flat().filter(i=>i['to']==1002));


// 4.print debit transaction of account 1002?
// console.log(accounts.find(i=>i['acno']==1002)['transactions']);

// 5.print highest balance ac details?
// console.log(accounts.reduce((a,b)=>a['balance']>b['balance']?a:b));