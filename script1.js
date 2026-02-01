
document.addEventListener('DOMContentLoaded',()=>{
  const expenseForm  = document.getElementById('expense-form')
  const totalAmountDisplay  = document.getElementById('total-amount')
  const expenselist = document.getElementById('expense-list')
  const  expenseNameInput = document.getElementById('expense-name')
  const expenseAmountInput = document.getElementById('expense-amount')

let expenses = JSON.parse(localStorage.getItem('expenses')) || []
let totalAmount = calculateTotal();


 expenseForm.addEventListener('submit',(e)=>{
   e.preventDefault()  // needed case of forms to prevent default 
   const name = expenseNameInput.value.trim()
    const amount= parseFloat(expenseAmountInput.value.trim()) 
 

if(name!=="" && !isNaN(amount) && amount >0){
    const newExpense={
        id : Date.now(),
        name,
        amount,
    }
    expenses.push(newExpense)
    saveExpensesTolocal();
    renderExpenses()
    updateTotal()

    expenseNameInput.value = ""     //name and amount will become blanck after click submit
    expenseAmountInput.value = ""
}
 })
function calculateTotal() {
    return expenses.reduce((sum,expense)=>sum + expense.amount , 0 )
}
      //every single input comes up in string format in 

function saveExpensesTolocal(){
    localStorage.setItem('expenses',JSON.stringify(expenses));
}
function updateTotal(){
    totalAmount = calculateTotal()
     totalAmountDisplay.textContent = totalAmount.toFixed(2);
}

function renderExpenses(){
        expenselist.innerHTML = ""; // Clear the list first so as we reload there should not be anything
        expenses.forEach(expense => {
    const li = document.createElement("li")
  li.innerHTML = ` ${expense.name}-${expense.amount} 
                 <button data-id = ${expense.id}> remove </button>`
   expenselist.appendChild(li)
        //inside append child should be li no the name of array
    });
}
    expenselist.addEventListener('click',(e)=>{
     if (e.target.tagName==='BUTTON'){
      const expenseId =  parseInt(e.target.getAttribute('data-id'))
      expenses =expenses.filter(expense=>expense.id!==expenseId)
      saveExpensesTolocal()
      renderExpenses()
      updateTotal()
     }
    })
}

 )






  
