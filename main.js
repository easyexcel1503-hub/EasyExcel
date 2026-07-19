// Load configuration
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
    setupEventListeners();
});

function initializePage() {
    // Apply brand configuration
    if (typeof SITE_CONFIG !== 'undefined') {
        document.getElementById('brandName').textContent = SITE_CONFIG.brandName || 'Consulting Platform';
        document.getElementById('contactEmail').textContent = SITE_CONFIG.contact.email || 'contact@example.com';
        document.getElementById('contactPhone').textContent = SITE_CONFIG.contact.phone || '+1 (555) 123-4567';
    }
    
    // Load content
    if (typeof SERVICES !== 'undefined') loadServices();
    if (typeof SYSTEMS !== 'undefined') loadSystems();
    if (typeof CASE_STUDIES !== 'undefined') loadCases();
    if (typeof METHODS !== 'undefined') loadMethods();
    
    // Default problems to show if not in data
    const defaultProblems = [
        'Unstructured Data',
        'Manual Processes',
        'Poor Visibility',
        'Inefficient Workflows',
        'Error-Prone Manual Work',
        'Disconnected Systems',
        'Slow Decision-Making',
        'Quality Issues',
        'Resource Inefficiency',
        'Scalability Challenges'
    ];
    
    loadProblems(defaultProblems);
}

function loadProblems(problems) {
    const container = document.getElementById('problemsGrid');
    container.innerHTML = problems.map((problem, i) => `
        <div class="problem-card">
            <h3>${problem}</h3>
            <p>Identify and solve ${problem.toLowerCase()} challenges in your organization</p>
        </div>
    `).join('');
}

function loadServices() {
    const container = document.getElementById('servicesGrid');
    container.innerHTML = SERVICES.map((service, i) => `
        <div class="service-card" onclick="openServiceModal(${i})">
            <div class="service-icon">${service.icon}</div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
            <p style="font-size: 0.9rem; color: #999; margin-top: 1rem;">Click to learn more →</p>
        </div>
    `).join('');
}

function openServiceModal(index) {
    const service = SERVICES[index];
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>${service.title}</h2>
        <h4 style="color: #ef4444; margin-top: 1.5rem;">Problem</h4>
        <p>${service.details.problem}</p>
        
        <h4 style="color: #f97316; margin-top: 1.5rem;">My Approach</h4>
        <ol style="padding-left: 20px;">
            ${service.details.approach.map(step => `<li style="margin-bottom: 0.5rem;">${step}</li>`).join('')}
        </ol>
        
        <h4 style="color: #22c55e; margin-top: 1.5rem;">Solution</h4>
        <p>${service.details.solution}</p>
        
        <h4 style="color: #06b6d4; margin-top: 1.5rem;">Expected Outcome</h4>
        <p>${service.details.outcome}</p>
    `;
    document.getElementById('serviceModal').style.display = 'block';
}

function closeServiceModal() {
    document.getElementById('serviceModal').style.display = 'none';
}

function loadSystems() {
    const container = document.getElementById('systemsGrid');
    const filtersContainer = document.getElementById('systemFilters');
    
    // Get unique categories
    const categories = ['all', ...new Set(SYSTEMS.map(s => s.category))];
    
    // Create filters
    filtersContainer.innerHTML = categories.map(cat => `
        <button class="filter-btn ${cat === 'all' ? 'active' : ''}" onclick="filterSystems('${cat}')">${cat === 'all' ? 'All Systems' : cat.charAt(0).toUpperCase() + cat.slice(1)}</button>
    `).join('');
    
    // Display systems
    displaySystems('all');
}

function filterSystems(category) {
    document.querySelectorAll('#systemFilters .filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    displaySystems(category);
}

function displaySystems(category) {
    const container = document.getElementById('systemsGrid');
    const filtered = category === 'all' ? SYSTEMS : SYSTEMS.filter(s => s.category === category);
    
    container.innerHTML = filtered.map((system, i) => `
        <div class="system-card">
            <span class="badge">${system.category}</span>
            <h3>${system.title}</h3>
            <p>${system.description}</p>
            <p style="font-size: 0.9rem; color: #999; margin-top: 1rem;">Technologies: ${system.technologies.join(', ')}</p>
        </div>
    `).join('');
}

function loadCases() {
    const container = document.getElementById('casesGrid');
    const filtersContainer = document.getElementById('caseFilters');
    
    // Get unique categories
    const categories = ['all', ...new Set(CASE_STUDIES.map(c => c.category))];
    
    // Create filters
    filtersContainer.innerHTML = categories.map(cat => `
        <button class="filter-btn ${cat === 'all' ? 'active' : ''}" onclick="filterCases('${cat}')">${cat === 'all' ? 'All Cases' : cat}</button>
    `).join('');
    
    displayCases('all');
}

function filterCases(category) {
    document.querySelectorAll('#caseFilters .filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    displayCases(category);
}

function displayCases(category) {
    const container = document.getElementById('casesGrid');
    const filtered = category === 'all' ? CASE_STUDIES : CASE_STUDIES.filter(c => c.category === category);
    
    container.innerHTML = filtered.map((caseStudy, i) => `
        <div class="case-card">
            <span class="badge">${caseStudy.category}</span>
            <h3>${caseStudy.title}</h3>
            <p style="color: #999; font-size: 0.9rem;">Industry: ${caseStudy.industry}</p>
            <p>${caseStudy.situation.substring(0, 100)}...</p>
            <p style="font-size: 0.9rem; color: #999; margin-top: 1rem;">Click to read full case study →</p>
        </div>
    `).join('');
}

function loadMethods() {
    const container = document.getElementById('methodsGrid');
    container.innerHTML = METHODS.map((method, i) => `
        <div class="method-card" onclick="openMethodModal(${i})">
            <div style="font-size: 2rem; margin-bottom: 1rem;">${method.icon}</div>
            <h3>${method.title}</h3>
            <p style="font-size: 0.9rem; color: #666;">${method.description}</p>
            <p style="font-size: 0.8rem; color: #999; margin-top: 1rem;">Click to learn more →</p>
        </div>
    `).join('');
}

function openMethodModal(index) {
    const method = METHODS[index];
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <h2>${method.title}</h2>
        <h4 style="color: #1e40af; margin-top: 1.5rem;">Purpose</h4>
        <p>${method.purpose}</p>
        
        <h4 style="color: #1e40af; margin-top: 1.5rem;">When to Use</h4>
        <p>${method.whenToUse}</p>
        
        <h4 style="color: #1e40af; margin-top: 1.5rem;">Steps</h4>
        <ol style="padding-left: 20px;">
            ${method.steps.map(step => `<li style="margin-bottom: 0.8rem;"><strong>${step.number}. ${step.name}</strong><br>${step.description}</li>`).join('')}
        </ol>
        
        <h4 style="color: #1e40af; margin-top: 1.5rem;">Example</h4>
        <p>${method.example}</p>
    `;
    document.getElementById('serviceModal').style.display = 'block';
}

function setupEventListeners() {
    // Mobile menu toggle
    const hamburger = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
        });
    });
    
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                company: document.getElementById('company').value,
                message: document.getElementById('message').value
            };
            
            console.log('Form submitted:', formData);
            
            // Show success message
            const formMessage = document.querySelector('.form-message') || createFormMessage();
            formMessage.textContent = '✓ Thank you! Your message has been sent.';
            formMessage.className = 'form-message success';
            formMessage.style.display = 'block';
            
            // Reset form
            contactForm.reset();
            
            // Hide message after 5 seconds
            setTimeout(() => {
                formMessage.style.display = 'none';
            }, 5000);
        });
    }
}

function createFormMessage() {
    const msg = document.createElement('div');
    msg.className = 'form-message';
    document.getElementById('contactForm').parentElement.appendChild(msg);
    return msg;
}

// Close modals on outside click
window.onclick = function(event) {
    const serviceModal = document.getElementById('serviceModal');
    if (event.target == serviceModal) {
        serviceModal.style.display = 'none';
    }
}
