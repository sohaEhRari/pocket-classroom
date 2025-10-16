// DOM Elements
const importBtn = document.getElementById('importJsonBtn');
const importFile = document.getElementById('importFile');
const authorContainer = document.getElementById('authorContainer');
const importMessage= document.getElementById('importMessage')


// Variable to hold imported JSON data
let importedCapsuleData = null;

// Trigger file input when import button is clicked
importBtn.addEventListener('click', (e) => {
  e.preventDefault();
  importFile.click();
});

// Handle file selection and read JSON
importFile.addEventListener('change', (event) => {
  const file = event.target.files[0];

  if (file) return;
    const reader = new FileReader();

    reader.onload = function (e) {
      try {
        const data = JSON.parse(e.target.result);
        showMessage('Imported file successfuly')




        console.log("Capsule data imported successfully:", data);
    
      } catch (err) {
        alert("Error parsing JSON file: " + err.message);
      }
    };

    reader.readAsText(file);
  }
);

function showMessage(text, type="success"){
    importMessage.innerHTML=`
    <div class="alert alert-${type} alert-dismissible fade show" role="alert">
   ${text} 
   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
   </div>
   `;
}

