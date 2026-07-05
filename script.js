// View Switching
function setView(viewName) {
    const interactiveView = document.getElementById('interactive-view');
    const classicView = document.getElementById('classic-view');
    const btnInteractive = document.getElementById('btn-interactive');
    const btnClassic = document.getElementById('btn-classic');

    if (viewName === 'interactive') {
        interactiveView.classList.add('active-view');
        classicView.classList.remove('active-view');
        btnInteractive.classList.add('active');
        btnClassic.classList.remove('active');
    } else {
        classicView.classList.add('active-view');
        interactiveView.classList.remove('active-view');
        btnClassic.classList.add('active');
        btnInteractive.classList.remove('active');
    }
    
    // Save preference to localStorage
    localStorage.setItem('resume-view-pref', viewName);
}

// Theme Toggle
function toggleTheme() {
    const body = document.body;
    const themeBtn = document.getElementById('theme-toggle');
    const icon = themeBtn.querySelector('i');
    
    body.classList.toggle('light-theme');
    
    if (body.classList.contains('light-theme')) {
        icon.className = 'fa-solid fa-moon';
        localStorage.setItem('resume-theme-pref', 'light');
    } else {
        icon.className = 'fa-solid fa-sun';
        localStorage.setItem('resume-theme-pref', 'dark');
    }
}

// Print / Save PDF
function printResume() {
    // Save current view
    const currentActiveView = document.querySelector('.view-section.active-view').id;
    
    // Switch to classic view before printing to ensure clean render
    setView('classic');
    
    // Tiny timeout to let DOM settle, then print
    setTimeout(() => {
        window.print();
        
        // Restore view after print dialog closes
        if (currentActiveView === 'interactive-view') {
            setView('interactive');
        }
    }, 150);
}

// Load Preferences on Start
document.addEventListener('DOMContentLoaded', () => {
    // Load View Preference
    const savedView = localStorage.getItem('resume-view-pref');
    if (savedView) {
        setView(savedView);
    }
    
    // Load Theme Preference
    const savedTheme = localStorage.getItem('resume-theme-pref');
    const themeBtn = document.getElementById('theme-toggle');
    const icon = themeBtn.querySelector('i');
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        icon.className = 'fa-solid fa-moon';
    } else {
        document.body.classList.remove('light-theme');
        icon.className = 'fa-solid fa-sun';
    }
});
