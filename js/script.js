// 1. Loader Effect
window.addEventListener('load', () => {
    document.getElementById('loader').style.display = 'none';
});

// 2. Scroll Reveal Animations (Nível Apple)
const sr = ScrollReveal({
    origin: 'bottom',
    distance: '60px',
    duration: 1000,
    delay: 200,
    reset: false
});

sr.reveal('.reveal', { interval: 100 });
sr.reveal('.hero-content', { delay: 400, origin: 'left' });
sr.reveal('.hero-visual', { delay: 500, origin: 'right' });

// 3. Smooth Scroll para navegação
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
// Senha para a Área de Funcionários
function checkPass() {
    const password = prompt("Introduza a senha de acesso:");
    
    // Podes mudar a senha aqui (atualmente é 'batista123')
    if (password === "batista123") {
        document.getElementById("staff-panel").style.display = "block";
        alert("Acesso Autorizado. Bom trabalho!");
    } else {
        alert("Senha incorreta. Acesso negado.");
    }
}

// Fechar Loader (Garante que o site aparece)
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    if(loader) {
        loader.style.opacity = '0';
        setTimeout(() => { loader.style.display = 'none'; }, 500);
    }
});

// 4. Console Log do Criador (Easter Egg de Pro)
console.log("%c BatistaWebStudio - Sistema Operativo Ativo", "color: #0066FF; font-weight: bold; font-size: 15px;");