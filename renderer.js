const { ipcRenderer } = require('electron');

class TodoApp {
    constructor() {
        this.todos = [];
        this.currentFilter = 'all';
        this.init();
    }

    async init() {
        this.setupEventListeners();
        await this.loadTodos();
        this.render();
        this.updateStats();
    }

    setupEventListeners() {
        // Add todo button and input
        const addBtn = document.getElementById('addBtn');
        const todoInput = document.getElementById('todoInput');

        addBtn.addEventListener('click', () => this.addTodo());
        todoInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.addTodo();
            }
        });

        // Filter buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.setFilter(e.target.dataset.filter);
            });
        });

        // Clear completed button
        const clearBtn = document.getElementById('clearCompleted');
        clearBtn.addEventListener('click', () => this.clearCompleted());

        // Listen for focus input message from main process
        ipcRenderer.on('focus-input', () => {
            todoInput.focus();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
                e.preventDefault();
                todoInput.focus();
            }
        });
    }

    async loadTodos() {
        try {
            this.todos = await ipcRenderer.invoke('load-todos');
        } catch (error) {
            console.error('Error loading todos:', error);
            this.todos = [];
        }
    }

    async saveTodos() {
        try {
            await ipcRenderer.invoke('save-todos', this.todos);
        } catch (error) {
            console.error('Error saving todos:', error);
        }
    }

    addTodo() {
        const input = document.getElementById('todoInput');
        const text = input.value.trim();

        if (!text) return;

        const todo = {
            id: Date.now().toString(),
            text: text,
            completed: false,
            createdAt: new Date().toISOString()
        };

        this.todos.unshift(todo);
        input.value = '';
        
        this.saveTodos();
        this.render();
        this.updateStats();
    }

    toggleTodo(id) {
        const todo = this.todos.find(t => t.id === id);
        if (todo) {
            todo.completed = !todo.completed;
            todo.completedAt = todo.completed ? new Date().toISOString() : null;
            
            this.saveTodos();
            this.render();
            this.updateStats();
        }
    }

    deleteTodo(id) {
        this.todos = this.todos.filter(t => t.id !== id);
        this.saveTodos();
        this.render();
        this.updateStats();
    }

    setFilter(filter) {
        this.currentFilter = filter;
        
        // Update active filter button
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.filter === filter);
        });
        
        this.render();
    }

    clearCompleted() {
        this.todos = this.todos.filter(todo => !todo.completed);
        this.saveTodos();
        this.render();
        this.updateStats();
    }

    getFilteredTodos() {
        switch (this.currentFilter) {
            case 'pending':
                return this.todos.filter(todo => !todo.completed);
            case 'completed':
                return this.todos.filter(todo => todo.completed);
            default:
                return this.todos;
        }
    }

    render() {
        const todoList = document.getElementById('todoList');
        const emptyState = document.getElementById('emptyState');
        const filteredTodos = this.getFilteredTodos();

        // Clear existing todos
        todoList.innerHTML = '';

        if (filteredTodos.length === 0) {
            emptyState.classList.remove('hidden');
            
            // Update empty state message based on filter
            const emptyTitle = emptyState.querySelector('h3');
            const emptyText = emptyState.querySelector('p');
            
            switch (this.currentFilter) {
                case 'pending':
                    emptyTitle.textContent = 'No pending tasks';
                    emptyText.textContent = 'All your tasks are completed! 🎉';
                    break;
                case 'completed':
                    emptyTitle.textContent = 'No completed tasks';
                    emptyText.textContent = 'Complete some tasks to see them here.';
                    break;
                default:
                    emptyTitle.textContent = 'No tasks yet';
                    emptyText.textContent = 'Add your first task above to get started!';
            }
        } else {
            emptyState.classList.add('hidden');
            
            filteredTodos.forEach(todo => {
                const li = this.createTodoElement(todo);
                todoList.appendChild(li);
            });
        }

        // Update clear completed button state
        const clearBtn = document.getElementById('clearCompleted');
        const hasCompleted = this.todos.some(todo => todo.completed);
        clearBtn.disabled = !hasCompleted;
    }

    createTodoElement(todo) {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.dataset.id = todo.id;

        // Add animation class for new todos
        if (Date.now() - parseInt(todo.id) < 1000) {
            li.classList.add('new');
        }

        li.innerHTML = `
            <div class="todo-checkbox">
                ${todo.completed ? `
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3">
                        <polyline points="20,6 9,17 4,12"></polyline>
                    </svg>
                ` : ''}
            </div>
            <span class="todo-text">${this.escapeHtml(todo.text)}</span>
            <div class="todo-actions">
                <button class="delete-btn" title="Delete todo">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="3,6 5,6 21,6"></polyline>
                        <path d="m19,6v14a2,2 0 0,1 -2,2H7a2,2 0 0,1 -2,-2V6m3,0V4a2,2 0 0,1 2,-2h4a2,2 0 0,1 2,2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </div>
        `;

        // Add click event for toggling todo (main feature)
        li.addEventListener('click', (e) => {
            // Don't toggle if clicking on delete button
            if (e.target.closest('.delete-btn')) {
                return;
            }
            this.toggleTodo(todo.id);
        });

        // Add delete button event
        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.deleteTodo(todo.id);
        });

        return li;
    }

    updateStats() {
        const total = this.todos.length;
        const completed = this.todos.filter(todo => todo.completed).length;
        const pending = total - completed;

        document.getElementById('totalTodos').textContent = total;
        document.getElementById('completedTodos').textContent = completed;
        document.getElementById('pendingTodos').textContent = pending;
    }

    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new TodoApp();
});

// Handle app focus
window.addEventListener('focus', () => {
    // Reload todos when app regains focus (in case data was modified externally)
    if (window.todoApp) {
        window.todoApp.loadTodos().then(() => {
            window.todoApp.render();
            window.todoApp.updateStats();
        });
    }
});
