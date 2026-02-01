let transactions =[
  {
    id:1,
    date: "2025-12-29",
    amount: -440,
    status:"Success",
    type: "expense",

  },
  {
    id:1,
    date: "2025-12-27",
    amount: -440,
    status:"Success",
    type: "expense",

  },
  {
    id:1,
    date: "2025-12-26",
    amount: -440,
    status:"Success",
    type: "expense",

  },
];

let monthlyIncome= 2645;
let monthlyExpenses= 1895;

const today = new Date().toISOString().split('T')[0]
document.getElementById('incomeDate').value = today;
document.getElementById('expenseDate').value = today;

// show modals
function openIncomeModal(){
  document.getElementById('incomeModal').style.display = 'block';
  document.body.style.overflow = 'hidden';
}
function openExpenseModal(){
  document.getElementById('expenseModal').style.display = 'block';
  document.body.style.overflow = 'hidden';
}

// common close
function closeModal(id){
  const modal = document.getElementById(id);
  if(modal){
    modal.style.display = 'none';
    document.body.style.overflow = '';
  }
}

function addIncome(){
const amount = parseFloat(document.getElementById('incomeAmount').value);
const category = document.getElementById('incomeCategory').value;
const date = document.getElementById('incomeDate').value;
const description = document.getElementById('incomeDescription').value;

if(!amount ||!category ||!date){
  alert('Please fill in all required fields.');
  return;
}

const newTransaction = {
  id: transactions.length + 1,
  date: date,
  amount: amount,
  status: "Success",
  type: "income",
  category: category.charAt(0).toUpperCase() + category.slice(1),
  description: description
};
transactions.unshift(newTransaction);
monthlyIncome += amount;
updateDashboard();
updateTransactionTable();

closeModal('incomeModal');
showNotification('Income added successfully!','success')
}

function addExpense(){
const amount = parseFloat(document.getElementById('expenseAmount').value);
const category = document.getElementById('expenseCategory').value;
const date = document.getElementById('expenseDate').value;
const description = document.getElementById('expenseDescription').value;

if(!amount ||!category ||!date){
  alert('Please fill in all required fields.');
  return;
}

const newTransaction = {
  id: transactions.length + 1,
  date: date,
  amount: -amount,
  status: "Success",
  type: "expense",
  category: category.charAt(0).toUpperCase() + category.slice(1),
  description: description
};
transactions.unshift(newTransaction);
monthlyExpenses += amount;
updateDashboard();
updateTransactionTable();

closeModal('expenseModal');
showNotification('Expense added successfully!','success')
}

function updateDashboard(){
  document.querySelector('.income-amount').textContent=`${ monthlyIncome.toLocaleString()}.00`;
  
  document.querySelector('.expense-amount').textContent=`${ monthlyExpenses.toLocaleString()}.00`;
 let spendingLimit=12645
 const usedAmount=monthlyExpenses;
 const percentage = (usedAmount / spendingLimit) * 100;
  document.querySelector('.spending-limit').textContent=`${ (spendingLimit - usedAmount).toLocaleString()}.00`;
  document.querySelector('.progress-fill').style.width=`${Math.min(percentage,100)}%`; //dynamicaly change prodess bar
}
function updateTransactionTable(){
  const tbody = document.querySelector('.transactions-table tbody')
  tbody.innerHTML='';
  const recentTransactions = transactions.slice(0, 10);

  recentTransactions.forEach((transaction) => {
    const row= document.createElement('tr');
    const formattedDate= new Date(transaction.date).toLocaleDateString(
      'en-Us',{
        month:"short",
        day:"numeric",
        year:'numeric',

      }

    )

    const amountDisplay = transaction.amount > 0 ? `+$${transaction.amount.toLocaleString()}.00` : `-$${Math.abs(transaction.amount).toLocaleString()}.00`;
    
    row.innerHTML=`<td>${formattedDate}</td>
      <td>${transaction.category || 'General'}</td>
      <td style="color:${transaction.amount > 0 ? '#10b981' : '#ef4444'}">${amountDisplay}</td>
      
      <td><span class="status-success">${transaction.status}</span></td>
      <td><button class="action-btn">
        <i class="fas fa-ellipsis-h"></i>
      </button></td>`
    tbody.appendChild(row);
  
  })

}



function showNotification(message,type='success'){
const notification = document.createElement('div');
notification.style.cssText=`
position: fixed;
top: 2rem;
right: 2rem;
color: white;
padding: 1rem 1.5em;
border-radius: 8px;
box-shadow: 0 4px 12px rgba(0,0,0,0.15);
z-index: 1000;
animation: slideInRight 0.3s ease;
background:${type==='success'? '#10b981':'#ef4444'};
`
notification.textContent=message
document.body.appendChild(notification)

setTimeout(() => {
 notification.style.animation= 'slideOutRight 0.3s ease' 
 setTimeout(() => {
  document.body.removeChild(notification)

 },300)
},3000)
}

const style =document.createElement('style');
style.textContent=`
  @keyframes slideInRight{
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}
@keyframes slideOutRight{
   from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}`
document.head.appendChild(style);
document.addEventListener('DOMContentLoaded',function(){
 
  updateTransactionTable()
});
