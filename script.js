// Hamburger toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('nav ul');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Smooth scroll
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
        if (navLinks.classList.contains('show')) navLinks.classList.remove('show');
    });
});

// Dark/Light Mode
const themeBtn = document.getElementById('theme-btn');
themeBtn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    themeBtn.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});

// Scroll reveal
const sections = document.querySelectorAll('section');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-section');
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => {
    section.classList.add('hidden-section');
    observer.observe(section);
});

// Typed text in hero
const typedText = document.getElementById('typed-text');
const words = ["Frontend Developer.", "React.js Enthusiast.", "Web Designer."];
let i = 0,
    j = 0,
    currentWord = "",
    isDeleting = false;

function type() {
    if (i >= words.length) i = 0;
    currentWord = words[i];
    if (!isDeleting) {
        typedText.textContent = currentWord.slice(0, j + 1);
        j++;
        if (j === currentWord.length) {
            isDeleting = true;
            setTimeout(type, 1000);
            return;
        }
    } else {
        typedText.textContent = currentWord.slice(0, j - 1);
        j--;
        if (j === 0) {
            isDeleting = false;
            i++;
        }
    }
    setTimeout(type, isDeleting ? 50 : 150);
}
type();

// Fetch GitHub projects dynamically
const projectContainer = document.querySelector('.project-container');
fetch('https://api.github.com/users/yourusername/repos')
    .then(res => res.json())
    .then(data => {
        data.forEach(repo => {
            if (!repo.fork) { // Only original repos
                projectContainer.innerHTML += `
                    <div class="project-card">
                        <img src="https://via.placeholder.com/300x200" alt="${repo.name}">
                        <h3>${repo.name}</h3>
                        <p>${repo.description || 'No description'}</p>
                        <div class="project-links">
                            <a href="${repo.html_url}" target="_blank">GitHub</a>
                        </div>
                    </div>
                `;
            }
        });
    });