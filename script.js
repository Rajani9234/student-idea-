const addBtn = document.querySelector('.add-btn'); 
const formContainer = document.getElementById('formContainer');
const ideaForm = document.getElementById('ideaForm');
const ideaDisplay = document.getElementById('ideaDisplay');

addBtn.addEventListener('click', () => {
    formContainer.classList.remove('hidden'); 
    ideaDisplay.innerHTML = ""; 
});

ideaForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const title = document.getElementById('title').value;
    const desc = document.getElementById('description').value;
    const cat = document.getElementById('category').value;
    const tags = document.getElementById('tags') ? document.getElementById('tags').value : "";
    const today = new Date().toLocaleDateString('en-GB'); // DD/MM/YYYY

    renderIdeaCard(title, desc, cat, tags, today);
    
    formContainer.classList.add('hidden');
    ideaForm.reset();
});


function renderIdeaCard(title, desc, cat, tags, date) {
    ideaDisplay.innerHTML = `
        
        <div class="idea-card">
            <div class="card-header">
                <h2 class="card-title" id="val-title">${title}</h2>
                <span class="card-date">${date}</span>
            </div>
            
            <div class="badge-container">
                <span class="category-badge" id="val-cat">${cat}</span>
            </div>
            
            <p class="card-desc" id="val-desc">${desc}</p>
            
            <div class="badge-container">
                <span class="tag-badge" id="val-tags">${tags}</span>
            </div>
            
            <div class="card-footer">
                <div class="left-actions">
                    <div class="action-item" onclick="handleLike(this)">
                        <i class="fa-regular fa-thumbs-up"></i>
                        <span class="like-count">0</span>
                    </div>
                    <div class="action-item" onclick="toggleCommentBox()">
                        <i class="fa-regular fa-comment"></i>
                        <span class="comm-count">0</span>
                    </div>
                </div>
                
                <div class="right-actions">
                    <i class="fa-regular fa-pen-to-square btn-edit" onclick="editIdea()"> Edit</i>
                    <i class="fa-regular fa-trash-can btn-delete" onclick="deleteIdea()"></i>
                </div>
            </div>

            <div id="commentBox" class="comment-input-box hidden">
                <input type="text" id="cInput" placeholder="Add a comment...">
                <button onclick="postComment()" style="background:#1e3a8a; color:white; border:none; padding:5px 15px; border-radius:5px; cursor:pointer;">Post</button>
                <div id="cList" style="margin-top:10px; font-size:13px; color:#374151;"></div>
            </div>
        </div>
    `;
}



function handleLike(element) {
    let countSpan = element.querySelector('.like-count');
    let currentCount = parseInt(countSpan.innerText);
    
    
    if(element.style.color === "rgb(37, 99, 235)") { // If already blue
        element.style.color = "#2563eb"; // Keep it blue but this is just for logic
        countSpan.innerText = currentCount + 1;
        element.querySelector('i').className = "fa-solid fa-thumbs-up"; // Fill icon
    } else {
        element.style.color = "#2563eb";
        countSpan.innerText = currentCount + 1;
        element.querySelector('i').className = "fa-solid fa-thumbs-up";
    }
}

function toggleCommentBox() {
    document.getElementById('commentBox').classList.toggle('hidden');
}

function postComment() {
    const input = document.getElementById('cInput');
    const list = document.getElementById('cList');
    const countSpan = document.querySelector('.comm-count');

    if(input.value.trim() !== "") {
        let p = document.createElement('p');
        p.innerHTML = `<b>You:</b> ${input.value}`;
        p.style.borderBottom = "1px solid #eee";
        p.style.padding = "5px 0";
        list.appendChild(p);
        
        countSpan.innerText = parseInt(countSpan.innerText) + 1;
        input.value = "";
    }
}

function deleteIdea() {
    if(confirm("Are you sure you want to delete this idea?")) {
        ideaDisplay.innerHTML = "";
    }
}

function editIdea() {
   
    document.getElementById('title').value = document.getElementById('val-title').innerText;
    document.getElementById('description').value = document.getElementById('val-desc').innerText;
    
    
    formContainer.classList.remove('hidden');
    ideaDisplay.innerHTML = "";
}































































































