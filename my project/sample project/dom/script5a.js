const mainTitle = document.getElementById('main-title');
const toggleBtn = document.getElementById('toggle-form-btn');
const formContainer = document.getElementById('form-container');


toggleBtn.onclick = () => {      //opening and closing of add btn
    formContainer.classList.toggle('hidden');  //if hidden  is visible then deletes that  if not shows it
    toggleBtn.textContent = formContainer.classList.contains('hidden') ? "Add New Book" : "Hide Form";  //ifelse;if the form is currently hidden it sets the button text to"add new book" 
};
function saveToLocalStorage() {
    const books = [];
    document.querySelectorAll('.book-card').forEach(card => {
        const title = card.querySelector('.book-title').textContent;
        const author = card.querySelector('.book-author').textContent.replace('Author: ', '');
        const statusText = card.querySelector('.book-status').textContent;
        
        let borrowedBy = null;
        if (statusText.includes('Borrowed by')) {
            borrowedBy = statusText.replace('Status: Borrowed by ', '');
        }
        
        books.push({
            title: title,
            author: author,
            borrowedBy: borrowedBy
        });
    });
    localStorage.setItem('libraryBooks', JSON.stringify(books));
}

function loadFromLocalStorage() {
    const stored = localStorage.getItem('libraryBooks');
    if (!stored) return;
    
    const books = JSON.parse(stored);
    const grid = document.getElementById('book-grid');
    
    books.forEach(book => {
        const newCard = document.createElement('div');
        newCard.className = "book-card";
        
        const status = book.borrowedBy 
            ? `Status: Borrowed by ${book.borrowedBy}` 
            : "Status: Available";
        
        const buttonText = book.borrowedBy ? "Return" : "Borrow";
        
        newCard.innerHTML = `
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">Author: ${book.author}</p>
            <p class="book-status">${status}</p>
            <div class="card-buttons">
                <button class="action-btn">${buttonText}</button>
                <button class="remove-btn" onclick="handleRemove(this)">Remove</button>
            </div>
        `;
        
        const actionBtn = newCard.querySelector('.action-btn');
        
        if (book.borrowedBy) {
            actionBtn.onclick = () => handleReturn(actionBtn);
        } else {
            actionBtn.onclick = () => handleBorrow(actionBtn);
        }
        
        grid.appendChild(newCard);
    });
}
loadFromLocalStorage();
function handleBorrow(btn) { //clicks any borrow button//btn is passed so that js knows which btn is passed
    const name = prompt("Enter your name to borrow this book:");
    
    if (name) {                
        mainTitle.textContent = "Welcome " + name; // Change Header
        
        const allCards = document.querySelectorAll('.book-card');    //allbooks 
        allCards.forEach(card => {
           //through all book cards
            const actionBtn = card.querySelector('.action-btn');
            const statusText = card.querySelector('.book-status');

            if (actionBtn === btn) {     //checks if the button inside the loop matches the button(btn)that the user clicked 
                // The clicked book
                statusText.textContent = "Status: Borrowed by " + name;   //clicked book becomes return and remaining into download
                actionBtn.textContent = "Return";
                actionBtn.onclick = () => handleReturn(actionBtn);
            } else {
                // All other books
                actionBtn.textContent = "Download";
                actionBtn.onclick = null; // Disable borrowing others
            }
        });
        saveToLocalStorage();
    }
}

// --- 3. RETURN LOGIC ---
function handleReturn(btn) {
    mainTitle.textContent = "Simple Library System";
    
    const allCards = document.querySelectorAll('.book-card');
    allCards.forEach(card => {
        const actionBtn = card.querySelector('.action-btn');
        const statusText = card.querySelector('.book-status');

        statusText.textContent = "Status: Available";
        actionBtn.textContent = "Borrow";
        actionBtn.onclick = () => handleBorrow(actionBtn);
    });
    saveToLocalStorage();
}


function handleRemove(btn) {
    const isConfirmed = confirm("Are you sure you want to remove this book?");
    if (isConfirmed) {
        // Find the card and remove it from the page
        const card = btn.closest('.book-card');//climbs up the entire tree to find the entire card container to hold this button.remove()and then deletes the entire card from web page
        card.remove();
        saveToLocalStorage();
    }
    
}

// --- 5. ADD NEW BOOK TO BOTTOM ---
document.getElementById('add-book-confirm').onclick = () => {
    const title = document.getElementById('input-title').value;
    const author = document.getElementById('input-author').value;

    if (title && author) {
        const grid = document.getElementById('book-grid');
        const newCard = document.createElement('div');
        newCard.className = "book-card";
        
        newCard.innerHTML = `
            <h3 class="book-title">${title}</h3>
            <p class="book-author">Author: ${author}</p>
            <p class="book-status">Status: Available</p>
            <div class="card-buttons">
                <button class="action-btn" onclick="handleBorrow(this)">Borrow</button>
                <button class="remove-btn" onclick="handleRemove(this)">Remove</button>
            </div>
        `;
        
        grid.appendChild(newCard); // Adds to bottom
        
        // Reset form
        document.getElementById('input-title').value = '';
        document.getElementById('input-author').value = '';
        formContainer.classList.add('hidden');
        toggleBtn.textContent = "Add New Book";
        saveToLocalStorage();
    }
};