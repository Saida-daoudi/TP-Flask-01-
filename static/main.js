const addForm = document.getElementById('addForm');
const titleInput = document.getElementById('titleInput');
const titleError = document.getElementById('titleError');

addForm.addEventListener('submit', function(e){
  if(titleInput.value.trim() === ''){
    e.preventDefault();
    titleError.textContent = 'Veuillez entrer un titre';
    titleInput.focus();
  }
});

titleInput.addEventListener('input', function(){
  if(titleInput.value.trim()) titleError.textContent = '';
});

// Recherche
const searchInput = document.getElementById('searchInput');
searchInput.addEventListener('input', function(){
  const filter = searchInput.value.toLowerCase();
  document.querySelectorAll('#tasksList .task-item').forEach(item=>{
    const title = item.querySelector('.task-title').textContent.toLowerCase();
    item.style.display = title.includes(filter) ? 'flex' : 'none';
  });
});

// Modifier tâche
document.querySelectorAll('.btn-edit').forEach(btn=>{
  btn.addEventListener('click', ()=>{
    const id = btn.dataset.id;
    const title = btn.dataset.title;
    const priority = btn.dataset.priority;

    const newTitle = prompt('Modifier la tâche:', title);
    const newPriority = prompt('Priorité (basse, normale, haute):', priority);

    if(newTitle && newTitle.trim() !== '' && ['basse','normale','haute'].includes(newPriority)){
      fetch(`/edit/${id}`, {
        method: 'POST',
        headers: {'Content-Type':'application/x-www-form-urlencoded'},
        body: `title=${encodeURIComponent(newTitle.trim())}&priority=${newPriority}`
      }).then(()=> location.reload());
    }
  });
});

// Confirmation suppression
document.querySelectorAll('.deleteForm').forEach(form=>{
  form.addEventListener('submit', function(e){
    if(!confirm('Voulez-vous vraiment supprimer cette tâche ?')) e.preventDefault();
  });
});