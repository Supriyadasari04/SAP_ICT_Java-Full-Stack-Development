        let transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        let currentFilter = 'all';
        let editId = null;

        const formatCurrency = (amount) => {
            return new Intl.NumberFormat('en-IN', {
                style: 'currency',
                currency: 'INR'
            }).format(amount);
        };

        const formatDate = (dateString) => {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'short',
                year: 'numeric'
            });
        };

        const getCategoryClass = (category) => {
            const classes = {
                'food': 'category-food',
                'transport': 'category-transport',
                'shopping': 'category-shopping',
                'bills': 'category-bills',
                'entertainment': 'category-entertainment',
                'other': 'category-other'
            };
            return classes[category] || 'category-other';
        };

        const getCategoryName = (category) => {
            const names = {
                'food': 'Food & Dining',
                'transport': 'Transportation',
                'shopping': 'Shopping',
                'bills': 'Bills & Utilities',
                'entertainment': 'Entertainment',
                'other': 'Other'
            };
            return names[category] || 'Other';
        };

        const showNotification = (message, type = 'success') => {
            const notification = document.getElementById('notification');
            const icon = notification.querySelector('i');
            const text = notification.querySelector('span');
            
            text.textContent = message;
            icon.className = type === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle';
            notification.className = `notification ${type === 'error' ? 'notification-error' : ''}`;
            
            notification.classList.add('show');
            
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        };

        const calculateStats = () => {
            const totalIncome = transactions
                .filter(t => t.type === 'income')
                .reduce((sum, t) => sum + parseFloat(t.amount), 0);
            
            const totalExpenses = transactions
                .filter(t => t.type === 'expense')
                .reduce((sum, t) => sum + parseFloat(t.amount), 0);
            
            const balance = totalIncome - totalExpenses;
            
            const currentMonth = new Date().getMonth();
            const currentYear = new Date().getFullYear();
            const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
            const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;
            
            const monthlyIncome = transactions
                .filter(t => {
                    const tDate = new Date(t.date);
                    return t.type === 'income' && 
                           tDate.getMonth() === currentMonth && 
                           tDate.getFullYear() === currentYear;
                })
                .reduce((sum, t) => sum + parseFloat(t.amount), 0);
            
            const monthlyExpenses = transactions
                .filter(t => {
                    const tDate = new Date(t.date);
                    return t.type === 'expense' && 
                           tDate.getMonth() === currentMonth && 
                           tDate.getFullYear() === currentYear;
                })
                .reduce((sum, t) => sum + parseFloat(t.amount), 0);
            
            const monthlySavings = monthlyIncome - monthlyExpenses;
            
            const lastMonthIncome = transactions
                .filter(t => {
                    const tDate = new Date(t.date);
                    return t.type === 'income' && 
                           tDate.getMonth() === lastMonth && 
                           tDate.getFullYear() === lastMonthYear;
                })
                .reduce((sum, t) => sum + parseFloat(t.amount), 0) || 1;
            
            const lastMonthExpenses = transactions
                .filter(t => {
                    const tDate = new Date(t.date);
                    return t.type === 'expense' && 
                           tDate.getMonth() === lastMonth && 
                           tDate.getFullYear() === lastMonthYear;
                })
                .reduce((sum, t) => sum + parseFloat(t.amount), 0) || 1;
            
            const lastMonthSavings = lastMonthIncome - lastMonthExpenses;
            
            const incomeChange = ((monthlyIncome - lastMonthIncome) / lastMonthIncome * 100).toFixed(1);
            const expenseChange = ((monthlyExpenses - lastMonthExpenses) / lastMonthExpenses * 100).toFixed(1);
            const savingsChange = lastMonthSavings !== 0 ? 
                ((monthlySavings - lastMonthSavings) / Math.abs(lastMonthSavings) * 100).toFixed(1) : 
                monthlySavings > 0 ? '100.0' : '-100.0';
            
            document.getElementById('balance-amount').textContent = formatCurrency(balance);
            document.getElementById('balance-change').textContent = `${balance >= 0 ? '+' : ''}0.0%`;
            
            document.getElementById('monthly-income').textContent = formatCurrency(monthlyIncome);
            document.getElementById('monthly-expenses').textContent = formatCurrency(monthlyExpenses);
            document.getElementById('monthly-savings').textContent = formatCurrency(monthlySavings);
            
            document.getElementById('income-change').textContent = `${incomeChange >= 0 ? '+' : ''}${incomeChange}%`;
            document.getElementById('expense-change').textContent = `${expenseChange >= 0 ? '+' : ''}${expenseChange}%`;
            document.getElementById('savings-change').textContent = `${savingsChange >= 0 ? '+' : ''}${savingsChange}%`;
            
            document.getElementById('income-change').className = incomeChange >= 0 ? 'positive' : 'negative';
            document.getElementById('expense-change').className = expenseChange >= 0 ? 'negative' : 'positive';
            document.getElementById('savings-change').className = savingsChange >= 0 ? 'positive' : 'negative';
        };

        const filterTransactions = () => {
            const today = new Date().toISOString().split('T')[0];
            const currentMonth = new Date().getMonth();
            const currentYear = new Date().getFullYear();
            
            let filtered = transactions;
            
            if (currentFilter === 'income') {
                filtered = transactions.filter(t => t.type === 'income');
            } else if (currentFilter === 'expense') {
                filtered = transactions.filter(t => t.type === 'expense');
            } else if (currentFilter === 'today') {
                filtered = transactions.filter(t => t.date === today);
            } else if (currentFilter === 'month') {
                filtered = transactions.filter(t => {
                    const tDate = new Date(t.date);
                    return tDate.getMonth() === currentMonth && tDate.getFullYear() === currentYear;
                });
            }
            
            return filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
        };

        const renderTransactions = () => {
            const tbody = document.getElementById('transactions-body');
            const filtered = filterTransactions();
            
            if (filtered.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="6">
                            <div class="empty-state">
                                <i class="fas fa-receipt"></i>
                                <h3>No transactions found</h3>
                                <p>Try changing your filter or add a new transaction</p>
                            </div>
                        </td>
                    </tr>
                `;
                return;
            }
            
            tbody.innerHTML = filtered.map(transaction => `
                <tr>
                    <td>${formatDate(transaction.date)}</td>
                    <td>${transaction.description}</td>
                    <td>
                        <span class="category-tag ${getCategoryClass(transaction.category)}">
                            ${getCategoryName(transaction.category)}
                        </span>
                    </td>
                    <td>
                        <span class="type-badge ${transaction.type === 'income' ? 'type-income' : 'type-expense'}">
                            ${transaction.type === 'income' ? 'Income' : 'Expense'}
                        </span>
                    </td>
                    <td class="amount-cell ${transaction.type === 'income' ? 'amount-income' : 'amount-expense'}">
                        ${transaction.type === 'income' ? '+' : '-'}${formatCurrency(parseFloat(transaction.amount))}
                    </td>
                    <td>
                        <div class="action-buttons">
                            <button class="icon-btn edit-btn" data-id="${transaction.id}">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="icon-btn icon-btn-danger delete-btn" data-id="${transaction.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `).join('');
            
            document.querySelectorAll('.edit-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    openEditModal(id);
                });
            });
            
            document.querySelectorAll('.delete-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = e.currentTarget.dataset.id;
                    deleteTransaction(id);
                });
            });
        };

        const saveTransactions = () => {
            localStorage.setItem('transactions', JSON.stringify(transactions));
        };

        const addTransaction = (transaction) => {
            transaction.id = Date.now().toString();
            transactions.push(transaction);
            saveTransactions();
            calculateStats();
            renderTransactions();
            showNotification('Transaction added successfully');
        };

        const updateTransaction = (id, updatedTransaction) => {
            const index = transactions.findIndex(t => t.id === id);
            if (index !== -1) {
                transactions[index] = { ...updatedTransaction, id };
                saveTransactions();
                calculateStats();
                renderTransactions();
                showNotification('Transaction updated successfully');
            }
        };

        const deleteTransaction = (id) => {
            if (confirm('Are you sure you want to delete this transaction?')) {
                transactions = transactions.filter(t => t.id !== id);
                saveTransactions();
                calculateStats();
                renderTransactions();
                showNotification('Transaction deleted', 'error');
            }
        };

        const openEditModal = (id) => {
            const transaction = transactions.find(t => t.id === id);
            if (transaction) {
                editId = id;
                document.getElementById('edit-id').value = transaction.id;
                document.getElementById('edit-description').value = transaction.description;
                document.getElementById('edit-amount').value = transaction.amount;
                document.getElementById('edit-type').value = transaction.type;
                document.getElementById('edit-category').value = transaction.category;
                document.getElementById('edit-date').value = transaction.date;
                
                document.getElementById('edit-modal').style.display = 'flex';
            }
        };

        const closeEditModal = () => {
            document.getElementById('edit-modal').style.display = 'none';
            editId = null;
        };

        document.addEventListener('DOMContentLoaded', () => {
            document.getElementById('date').value = new Date().toISOString().split('T')[0];
            
            calculateStats();
            renderTransactions();
            
            document.getElementById('transaction-form').addEventListener('submit', (e) => {
                e.preventDefault();
                
                const transaction = {
                    description: document.getElementById('description').value,
                    amount: parseFloat(document.getElementById('amount').value).toFixed(2),
                    type: document.getElementById('type').value,
                    category: document.getElementById('category').value,
                    date: document.getElementById('date').value
                };
                
                addTransaction(transaction);
                document.getElementById('transaction-form').reset();
                document.getElementById('date').value = new Date().toISOString().split('T')[0];
            });
            
            document.getElementById('clear-form').addEventListener('click', () => {
                document.getElementById('transaction-form').reset();
                document.getElementById('date').value = new Date().toISOString().split('T')[0];
            });
            
            document.getElementById('edit-form').addEventListener('submit', (e) => {
                e.preventDefault();
                
                const updatedTransaction = {
                    description: document.getElementById('edit-description').value,
                    amount: parseFloat(document.getElementById('edit-amount').value).toFixed(2),
                    type: document.getElementById('edit-type').value,
                    category: document.getElementById('edit-category').value,
                    date: document.getElementById('edit-date').value
                };
                
                updateTransaction(editId, updatedTransaction);
                closeEditModal();
            });
            
            document.getElementById('close-modal').addEventListener('click', closeEditModal);
            document.getElementById('cancel-edit').addEventListener('click', closeEditModal);
            
            document.getElementById('edit-modal').addEventListener('click', (e) => {
                if (e.target === document.getElementById('edit-modal')) {
                    closeEditModal();
                }
            });
            
            document.querySelectorAll('.filter-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    currentFilter = btn.dataset.filter;
                    renderTransactions();
                });
            });
            
            const navItems = document.querySelectorAll('.nav-item');
            navItems.forEach(item => {
                item.addEventListener('click', (e) => {
                    e.preventDefault();
                    navItems.forEach(i => i.classList.remove('active'));
                    item.classList.add('active');
                });
            });
        });