const canvas = document.getElementById("matrixBackground");
const ctx = canvas.getContext("2d");

canvas.height = window.innerHeight;
canvas.width = window.innerWidth;

const letters = "1337H4CK3R C0D3R P33R L34RN1NG 42".split("");

const fontSize = 16;
const columns = canvas.width / fontSize;
const drops = Array(Math.floor(columns)).fill(1);

function draw() {
  // Transparent black background to create fading effect
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#00FF66"; // 1337 green
  ctx.font = fontSize + "px monospace";

  for (let i = 0; i < drops.length; i++) {
    const text = letters[Math.floor(Math.random() * letters.length)];
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);

    // reset drop randomly after reaching bottom
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    drops[i]++;
  }
}

setInterval(draw, 33); // ~30fps

// Handle window resize
window.addEventListener("resize", () => {
  canvas.height = window.innerHeight;
  canvas.width = window.innerWidth;
});

const inputBox = document.getElementById('input-box');
const listContainer = document.getElementById('list-container');
const allBtn = document.getElementById("all-btn");
const encoursBtn = document.getElementById("encours-btn");
const termineBtn = document.getElementById("termine-btn");
function ajouterTache() {
    if ( inputBox.value === '') {
        alert("il faut ecrire quelque chose");
    }
    else {
        let li = document.createElement("li");
        li.innerHTML= inputBox.value ;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        //span.innerHTML = "x"
        li.appendChild(span);

    }
    inputBox.value = '' ;
    saveData () ;

}

listContainer.addEventListener("click" , function(e) { // function(e) : e c'est l'objet evenement déclenché par le naviguateur lors du clic contient l'element cliqué , position ....
    if ( e.target.tagName === 'LI') {
        e.target.classList.toggle("checked"); 
        saveData () ;
    }
    else if ( e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData () ;
    }  
},false);
function saveData () {
    localStorage.setItem("data",listContainer.innerHTML);
}
function showTask () {
    listContainer.innerHTML = localStorage.getItem("data");
}
showTask() ;
function All ( ) {

}
// Boutons


// Bouton "All" = afficher toutes les tâches
allBtn.addEventListener("click", () => {
    const tasks = listContainer.querySelectorAll("li");
    tasks.forEach(task => task.style.display = "flex");
});

// Bouton "Encours" = afficher seulement les tâches non cochées
encoursBtn.addEventListener("click", () => {
    const tasks = listContainer.querySelectorAll("li");
    tasks.forEach(task => {
        if (task.classList.contains("checked")) {
            task.style.display = "none";
        } else {
            task.style.display = "flex";
        }
    });
});

// Bouton "Terminé" = afficher seulement les tâches cochées
termineBtn.addEventListener("click", () => {
    const tasks = listContainer.querySelectorAll("li");
    tasks.forEach(task => {
        if (task.classList.contains("checked")) {
            task.style.display = "flex";
        } else {
            task.style.display = "none";
        }
    });
});
