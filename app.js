// NYU Club Registration, Authorization & Assessment Platform JavaScript

// Application state
let currentSection = 'home';
let newsletterEmails = [];

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeStartCards();
    initializeResourceLinks();
    initializeBrandingNavigation();
    initializeFAQAccordion();
    initializeForms();
    initializeTrainingModules();
    initializeNewsletter();
    initializeTemplateDownloads();
    initializeNewsletterChart();
    initializeModals();
    console.log('NYU Club Registration platform initialized');
});

// Navigation functionality
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetSection = link.dataset.section;
            
            if (targetSection) {
                showSection(targetSection);
                
                // Update active nav link
                navLinks.forEach(l => l.classList.remove('active'));
                link.classList.add('active');
                
                // Update current section
                currentSection = targetSection;
                
                // Scroll to top
                window.scrollTo(0, 0);
            }
        });
    });
}

// Initialize branding navigation (logo click to home)
function initializeBrandingNavigation() {
    const nyuLogo = document.querySelector('.nyu-logo');
    const siteTitle = document.querySelector('.site-title');
    
    // Make NYU logo clickable to return home
    if (nyuLogo) {
        nyuLogo.style.cursor = 'pointer';
        nyuLogo.addEventListener('click', () => {
            showSection('home');
            updateActiveNavLink('home');
            window.scrollTo(0, 0);
        });
    }
    
    // Make site title clickable to return home
    if (siteTitle) {
        siteTitle.style.cursor = 'pointer';
        siteTitle.addEventListener('click', () => {
            showSection('home');
            updateActiveNavLink('home');
            window.scrollTo(0, 0);
        });
    }
}

// Show specific section
function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.remove('active');
    });
    
    const targetSection = document.getElementById(sectionId);
    if (targetSection) {
        targetSection.classList.add('active');
        currentSection = sectionId;
    } else {
        console.error(`Section with id '${sectionId}' not found`);
    }
}

// Initialize start here cards
function initializeStartCards() {
    const startCards = document.querySelectorAll('.start-card');
    
    startCards.forEach(card => {
        // Add click handler for entire card
        card.addEventListener('click', () => {
            const targetSection = card.dataset.section;
            if (targetSection) {
                showSection(targetSection);
                updateActiveNavLink(targetSection);
                window.scrollTo(0, 0);
            }
        });
        
        // Add click handler for button within card
        const button = card.querySelector('.btn');
        if (button) {
            button.addEventListener('click', (e) => {
                e.stopPropagation();
                const targetSection = card.dataset.section;
                if (targetSection) {
                    showSection(targetSection);
                    updateActiveNavLink(targetSection);
                    window.scrollTo(0, 0);
                }
            });
        }
    });
}

// Update active navigation link
function updateActiveNavLink(sectionId) {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.section === sectionId) {
            link.classList.add('active');
        }
    });
    currentSection = sectionId;
}

// Initialize FAQ Accordion
function initializeFAQAccordion() {
    const faqQuestions = document.querySelectorAll('.faq-question');
    
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const answer = question.nextElementSibling;
            const isActive = question.classList.contains('active');
            
            // Close all other FAQ items
            faqQuestions.forEach(q => {
                q.classList.remove('active');
                q.nextElementSibling.classList.remove('active');
            });
            
            // Toggle current item
            if (!isActive) {
                question.classList.add('active');
                answer.classList.add('active');
            }
        });
    });
}

// Initialize Forms with PDF Generation
function initializeForms() {
    // Club Application Form
    const clubForm = document.getElementById('clubApplicationForm');
    if (clubForm) {
        clubForm.addEventListener('submit', (e) => {
            e.preventDefault();
            generateClubApplicationPDF();
        });
    }
    
    // Constitution Form
    const constitutionForm = document.getElementById('constitutionForm');
    if (constitutionForm) {
        constitutionForm.addEventListener('submit', (e) => {
            e.preventDefault();
            generateConstitutionPDF();
        });
    }
}

// Generate Club Application PDF
function generateClubApplicationPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get form data
    const clubName = document.getElementById('clubName').value;
    const clubDescription = document.getElementById('clubDescription').value;
    const clubType = document.getElementById('clubType').value;
    const presidentName = document.getElementById('presidentName').value;
    const presidentEmail = document.getElementById('presidentEmail').value;
    const advisorName = document.getElementById('advisorName').value;
    
    // NYU Header with proper table format
    doc.setFontSize(20);
    doc.setTextColor(87, 6, 140); // NYU Purple
    doc.text('NEW YORK UNIVERSITY', 20, 30);
    
    doc.setFontSize(16);
    doc.text('Club Application Form', 20, 45);
    
    // Draw a table-like structure
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    
    let yPos = 70;
    const lineHeight = 20;
    const labelX = 20;
    const valueX = 100;
    
    // Create table structure
    const formData = [
        ['Club Name:', clubName],
        ['Club Type:', clubType],
        ['President Name:', presidentName],
        ['President Email:', presidentEmail],
        ['Faculty Advisor:', advisorName]
    ];
    
    // Draw table rows
    formData.forEach(([label, value]) => {
        // Draw border
        doc.rect(15, yPos - 15, 175, lineHeight);
        
        // Add label and value
        doc.setFont(undefined, 'bold');
        doc.text(label, labelX, yPos);
        doc.setFont(undefined, 'normal');
        doc.text(value, valueX, yPos);
        
        yPos += lineHeight;
    });
    
    // Description section
    yPos += 10;
    doc.setFont(undefined, 'bold');
    doc.text('Club Description:', labelX, yPos);
    yPos += 10;
    
    doc.setFont(undefined, 'normal');
    const splitDescription = doc.splitTextToSize(clubDescription, 170);
    doc.text(splitDescription, labelX, yPos);
    
    // Add signature section
    yPos = 220;
    doc.rect(15, yPos - 10, 175, 40);
    doc.setFont(undefined, 'bold');
    doc.text('Signatures:', labelX, yPos);
    yPos += 15;
    doc.setFont(undefined, 'normal');
    doc.text('President Signature: ________________________', labelX, yPos);
    yPos += 10;
    doc.text('Advisor Signature: ________________________', labelX, yPos);
    
    // Footer
    yPos = 280;
    doc.setFontSize(10);
    doc.setTextColor(128, 128, 128);
    doc.text('Generated by NYU Club Registration System', 20, yPos);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, yPos + 10);
    
    // Save PDF
    doc.save(`${clubName.replace(/\s+/g, '_')}_Application.pdf`);
    
    // Show success toast
    showToast('Application PDF generated successfully with proper formatting!');
    
    // Reset form
    document.getElementById('clubApplicationForm').reset();
}

// Generate Constitution PDF
function generateConstitutionPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Get form data
    const orgName = document.getElementById('orgName').value;
    const purpose = document.getElementById('purpose').value;
    const membershipReq = document.getElementById('membershipReq').value;
    const meetingFreq = document.getElementById('meetingFreq').value;
    const officerRoles = document.getElementById('officerRoles').value;
    
    // NYU Header with proper formatting
    doc.setFontSize(20);
    doc.setTextColor(87, 6, 140); // NYU Purple
    doc.text('NEW YORK UNIVERSITY', 20, 30);
    
    doc.setFontSize(16);
    doc.text(`Constitution of ${orgName}`, 20, 45);
    
    doc.setFontSize(12);
    doc.setTextColor(0, 0, 0);
    
    let yPos = 70;
    const lineHeight = 8;
    const sectionSpacing = 15;
    
    // Article I: Purpose
    doc.setFont(undefined, 'bold');
    doc.text('Article I: Purpose', 20, yPos);
    yPos += sectionSpacing;
    
    doc.setFont(undefined, 'normal');
    const splitPurpose = doc.splitTextToSize(purpose, 170);
    doc.text(splitPurpose, 20, yPos);
    yPos += (splitPurpose.length * lineHeight) + sectionSpacing;
    
    // Article II: Membership
    doc.setFont(undefined, 'bold');
    doc.text('Article II: Membership', 20, yPos);
    yPos += sectionSpacing;
    
    doc.setFont(undefined, 'normal');
    const splitMembership = doc.splitTextToSize(membershipReq, 170);
    doc.text(splitMembership, 20, yPos);
    yPos += (splitMembership.length * lineHeight) + sectionSpacing;
    
    // Article III: Meetings
    doc.setFont(undefined, 'bold');
    doc.text('Article III: Meetings', 20, yPos);
    yPos += sectionSpacing;
    
    doc.setFont(undefined, 'normal');
    doc.text(`Meeting Frequency: ${meetingFreq}`, 20, yPos);
    yPos += sectionSpacing;
    
    // Article IV: Officers
    doc.setFont(undefined, 'bold');
    doc.text('Article IV: Officers', 20, yPos);
    yPos += sectionSpacing;
    
    doc.setFont(undefined, 'normal');
    const rolesArray = officerRoles.split(',');
    doc.text('Officer Positions:', 20, yPos);
    yPos += 10;
    
    rolesArray.forEach((role, index) => {
        doc.text(`${index + 1}. ${role.trim()}`, 30, yPos);
        yPos += 8;
    });
    
    // Add approval section
    yPos += 20;
    doc.setFont(undefined, 'bold');
    doc.text('Approval Section:', 20, yPos);
    yPos += 15;
    doc.setFont(undefined, 'normal');
    doc.text('OCRA Review: ________________________', 20, yPos);
    yPos += 10;
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, yPos);
    
    // Footer
    yPos = 280;
    doc.setFontSize(10);
    doc.setTextColor(128, 128, 128);
    doc.text('Generated by NYU Club Registration System', 20, yPos);
    doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, yPos + 10);
    
    // Save PDF
    doc.save(`${orgName.replace(/\s+/g, '_')}_Constitution.pdf`);
    
    // Show success toast
    showToast('Constitution PDF generated successfully with proper formatting!');
    
    // Reset form
    document.getElementById('constitutionForm').reset();
}

// Initialize Training Modules
function initializeTrainingModules() {
    const moduleCards = document.querySelectorAll('.module-card');
    
    moduleCards.forEach(card => {
        card.addEventListener('click', () => {
            const moduleId = card.dataset.module;
            openTrainingModal(moduleId);
        });
    });
}

// Training module content
const trainingModules = {
    recruitment: {
        title: 'Recruitment 101',
        description: 'Learn effective strategies to attract and retain diverse members for your student organization.',
        content: [
            'Develop compelling messaging that resonates with your target audience',
            'Utilize multiple recruitment channels including social media, campus events, and word-of-mouth',
            'Create an inclusive recruitment process that welcomes students from all backgrounds',
            'Implement retention strategies to keep members engaged long-term',
            'Measure recruitment success and adjust strategies accordingly'
        ]
    },
    inclusive: {
        title: 'Inclusive Programming',
        description: 'Design events and activities that welcome and engage all students regardless of background.',
        content: [
            'Understand the principles of inclusive event planning',
            'Identify and eliminate barriers to participation',
            'Create programming that celebrates diversity and fosters belonging',
            'Implement accessibility considerations for all events',
            'Gather feedback to continuously improve inclusivity efforts'
        ]
    },
    budget: {
        title: 'Budget Management',
        description: 'Master the essentials of club financial planning and fiscal responsibility.',
        content: [
            'Create comprehensive budget plans for your organization',
            'Track expenses and maintain accurate financial records',
            'Understand NYU funding opportunities and application processes',
            'Implement cost-effective event planning strategies',
            'Prepare financial reports for stakeholders and university administration'
        ]
    },
    assessment: {
        title: 'Assessment Basics',
        description: 'Learn to measure your club\'s impact using data-driven assessment methods.',
        content: [
            'Define clear learning outcomes for club activities',
            'Select appropriate assessment methods and tools',
            'Collect and analyze member engagement data',
            'Use assessment results to improve programming',
            'Prepare annual assessment reports for university review'
        ]
    },
    safety: {
        title: 'Event Safety',
        description: 'Essential risk management and emergency planning for club activities.',
        content: [
            'Conduct thorough risk assessments for all club events',
            'Develop comprehensive emergency response plans',
            'Understand insurance requirements for different event types',
            'Implement safety protocols and communicate them to members',
            'Coordinate with university safety and security resources'
        ]
    },
    leadership: {
        title: 'Leadership Development',
        description: 'Build essential skills for effective student organization leadership.',
        content: [
            'Develop your personal leadership style and strengths',
            'Learn effective delegation and team management strategies',
            'Master conflict resolution and problem-solving techniques',
            'Build strong communication skills for diverse stakeholder groups',
            'Plan for leadership transition and succession within your organization'
        ]
    }
};

// Open Training Modal
function openTrainingModal(moduleId) {
    const modal = document.getElementById('moduleModal');
    const content = document.getElementById('moduleContent');
    const moduleData = trainingModules[moduleId];
    
    if (moduleData) {
        content.innerHTML = `
            <h3>${moduleData.title}</h3>
            <p class="module-description">${moduleData.description}</p>
            <h4>Key Learning Points:</h4>
            <ul class="module-points">
                ${moduleData.content.map(point => `<li>${point}</li>`).join('')}
            </ul>
            <div class="module-actions">
                <button class="btn btn--primary">Start Module</button>
                <button class="btn btn--outline">Download Materials</button>
            </div>
        `;
        
        modal.classList.remove('hidden');
    }
}

// Initialize Newsletter
function initializeNewsletter() {
    const newsletterBtn = document.getElementById('newsletterBtn');
    const newsletterModal = document.getElementById('newsletterModal');
    const newsletterForm = document.getElementById('newsletterForm');
    
    if (newsletterBtn) {
        newsletterBtn.addEventListener('click', () => {
            newsletterModal.classList.remove('hidden');
        });
    }
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const email = document.getElementById('newsletterEmail').value;
            const name = document.getElementById('newsletterName').value;
            
            // Store email in memory
            newsletterEmails.push({ email, name, date: new Date().toISOString() });
            
            // Close modal
            newsletterModal.classList.add('hidden');
            
            // Show success toast
            showToast(`Successfully subscribed ${name || email} to newsletter!`);
            
            // Reset form
            newsletterForm.reset();
            
            // Update metrics (simulate)
            updateMetrics();
        });
    }
}

// Initialize Template Downloads
function initializeTemplateDownloads() {
    const downloadButtons = document.querySelectorAll('.download-template');
    
    downloadButtons.forEach(button => {
        button.addEventListener('click', () => {
            const templateType = button.dataset.template;
            downloadTemplate(templateType);
        });
    });
}

// Download Template (simulated)
function downloadTemplate(templateType) {
    const templates = {
        constitution: 'Model Constitution Template',
        budget: 'Budget Worksheet',
        event: 'Event Planning Guide',
        assessment: 'Assessment Matrix'
    };
    
    const templateName = templates[templateType];
    
    if (templateName) {
        // In a real app, this would trigger actual file download
        showToast(`Downloading ${templateName}...`);
        
        // Simulate download delay
        setTimeout(() => {
            showToast(`${templateName} downloaded successfully!`);
        }, 1500);
    }
}

// Initialize Newsletter Chart (for Explainer section)
function initializeNewsletterChart() {
    const ctx = document.getElementById('newsletterChart');
    
    if (ctx && typeof Chart !== 'undefined') {
        new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Newsletter Signups', 'Page Views', 'PDF Downloads', 'Training Module Views'],
                datasets: [{
                    data: [42, 1240, 86, 167],
                    backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5'],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Newsletter & Platform Engagement Distribution',
                        font: {
                            size: 16,
                            weight: 'bold'
                        },
                        color: '#57068c'
                    },
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 20,
                            font: {
                                size: 12
                            }
                        }
                    }
                }
            }
        });
    }
}

// Initialize Modals
function initializeModals() {
    // Close modal functionality
    const modalCloses = document.querySelectorAll('.modal-close');
    modalCloses.forEach(close => {
        close.addEventListener('click', () => {
            close.closest('.modal').classList.add('hidden');
        });
    });
    
    // Close modal on overlay click
    const modalOverlays = document.querySelectorAll('.modal-overlay');
    modalOverlays.forEach(overlay => {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.closest('.modal').classList.add('hidden');
            }
        });
    });
    
    // ESC key to close modals
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            const openModals = document.querySelectorAll('.modal:not(.hidden)');
            openModals.forEach(modal => {
                modal.classList.add('hidden');
            });
        }
    });
}

// Show Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = document.getElementById('toastMessage');
    const toastClose = document.getElementById('toastClose');
    
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    
    // Auto-hide after 5 seconds
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 5000);
    
    // Manual close
    toastClose.addEventListener('click', () => {
        toast.classList.add('hidden');
    }, { once: true });
}

// Update Metrics (simulate real-time updates)
function updateMetrics() {
    const metricsCards = document.querySelectorAll('.metric-number');
    
    if (metricsCards.length >= 3) {
        // Increment values slightly
        const currentViews = parseInt(metricsCards[0].textContent.replace(',', ''));
        const currentDownloads = parseInt(metricsCards[1].textContent);
        const currentSignups = parseInt(metricsCards[2].textContent);
        
        metricsCards[0].textContent = (currentViews + Math.floor(Math.random() * 10)).toLocaleString();
        metricsCards[1].textContent = currentDownloads + Math.floor(Math.random() * 3);
        metricsCards[2].textContent = currentSignups + 1;
        
        // Update fourth metric if it exists (in explainer section)
        if (metricsCards[3]) {
            const currentOpenRate = parseInt(metricsCards[3].textContent.replace('%', ''));
            metricsCards[3].textContent = Math.min(99, currentOpenRate + Math.floor(Math.random() * 2)) + '%';
        }
    }
}

// Initialize resource links (simulate downloads)
function initializeResourceLinks() {
    const resourceLinks = document.querySelectorAll('.resources-section a, .content-section a[href="#"]');
    
    resourceLinks.forEach(link => {
        if (link.getAttribute('href') === '#') {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                handleResourceDownload(link.textContent.trim());
            });
        }
    });
}

// Handle resource downloads (simulated)
function handleResourceDownload(resourceName) {
    const resourceMap = {
        'Club Assessment Matrix Template': 'A comprehensive template for evaluating club activities and member engagement.',
        'Annual Report Guidelines': 'Step-by-step instructions for preparing annual club assessment reports.',
        'Best Practices Guide': 'Proven strategies for effective club assessment and continuous improvement.',
        'Cross-School Activity Agreement Template': 'Required documentation for clubs operating across multiple NYU schools.',
        'Multi-School Compliance Checklist': 'Essential requirements for maintaining compliance across multiple schools.',
        'School Liaison Contact Directory': 'Current contact information for all NYU school liaisons.'
    };
    
    const description = resourceMap[resourceName] || 'Resource document for club formation and management.';
    showToast(`Downloading: ${resourceName}`);
    
    // Simulate download
    setTimeout(() => {
        showToast(`${resourceName} downloaded successfully!`);
        updateMetrics();
    }, 1500);
}

// Accessibility enhancements
function initializeAccessibility() {
    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        // ESC key to close notifications and modals
        if (e.key === 'Escape') {
            const toast = document.getElementById('toast');
            if (!toast.classList.contains('hidden')) {
                toast.classList.add('hidden');
            }
        }
        
        // Enter key for interactive elements
        if (e.key === 'Enter') {
            const target = e.target;
            if (target.classList.contains('start-card') || target.classList.contains('module-card')) {
                target.click();
            }
        }
    });
    
    // Add focus indicators
    const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .start-card, .module-card');
    interactiveElements.forEach(element => {
        element.addEventListener('focus', () => {
            element.style.outline = '2px solid var(--nyu-purple)';
            element.style.outlineOffset = '2px';
        });
        
        element.addEventListener('blur', () => {
            element.style.outline = '';
            element.style.outlineOffset = '';
        });
    });
}

// Performance monitoring
function initializePerformanceMonitoring() {
    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`Page loaded in ${loadTime.toFixed(2)}ms`);
    });
}

// Error handling
function initializeErrorHandling() {
    window.addEventListener('error', (e) => {
        console.error('JavaScript error occurred:', e.error);
        showToast('An error occurred. Please refresh the page if you experience issues.');
    });
    
    window.addEventListener('unhandledrejection', (e) => {
        console.error('Unhandled promise rejection:', e.reason);
    });
}

// Initialize additional features after DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    // Initialize additional functionality
    initializeAccessibility();
    initializePerformanceMonitoring();
    initializeErrorHandling();
    
    console.log('All NYU Club Platform features initialized');
});

// Utility functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Export functions for testing or external use
window.NYUClubPlatform = {
    showSection,
    updateActiveNavLink,
    generateClubApplicationPDF,
    generateConstitutionPDF,
    showToast,
    openTrainingModal,
    currentSection: () => currentSection,
    newsletterEmails: () => [...newsletterEmails]
};