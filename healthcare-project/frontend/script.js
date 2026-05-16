document.addEventListener('DOMContentLoaded', () => {
    // Basic navigation active state handling
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        // Simple exact match or includes for active state styling
        if (href && href !== '#' && currentPath.includes(href)) {
            link.classList.add('active');
        }
    });

    // Slider for severity (symptoms.html)
    const severitySlider = document.getElementById('severitySlider');
    const severityLabel = document.getElementById('severityLabel');
    
    if (severitySlider && severityLabel) {
        severitySlider.addEventListener('input', (e) => {
            const val = parseInt(e.target.value);
            if(val === 1) severityLabel.textContent = "Mild";
            else if(val === 2) severityLabel.textContent = "Moderate";
            else severityLabel.textContent = "Severe";
            
            // Optional: change color based on severity
            if (val === 3) severityLabel.style.color = 'var(--danger-color)';
            else if (val === 2) severityLabel.style.color = 'var(--warning-color)';
            else severityLabel.style.color = 'var(--primary-color)';
        });
    }

    // Interactive symptom checkboxes toggle style
    const symptomCheckboxes = document.querySelectorAll('.symptom-checkbox input[type="checkbox"]');
    symptomCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', (e) => {
            const container = e.target.closest('.symptom-checkbox');
            if(e.target.checked) {
                container.style.borderColor = 'var(--primary-color)';
                container.style.backgroundColor = 'var(--secondary-color)';
            } else {
                container.style.borderColor = 'transparent';
                container.style.backgroundColor = 'var(--white)';
            }
        });
    });

    // AI Chat Popup Logic (patient-dashboard)
    const chatPopup = document.getElementById('aiChatPopup');
    const closeChatBtn = document.getElementById('closeChatBtn');
    const openChatBtn = document.getElementById('openChatBtn');

    if (chatPopup && closeChatBtn && openChatBtn) {
        closeChatBtn.addEventListener('click', () => {
            chatPopup.style.display = 'none';
            openChatBtn.style.display = 'flex';
        });

        openChatBtn.addEventListener('click', () => {
            chatPopup.style.display = 'flex';
            openChatBtn.style.display = 'none';
        });
    }
});
