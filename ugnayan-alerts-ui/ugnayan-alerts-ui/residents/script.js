// ============================================
// RESIDENT VIEW - ALERTS & CALAMITY
// Interactive functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeResident();
});

function initializeResident() {
    // Initialize toggle switches
    initializeAlertToggle();
    // Initialize safety checklist
    initializeSafetyChecklist();
    // Initialize card interactions
    initializeCardInteractions();
}

/**
 * Initialize Alert Toggle
 */
function initializeAlertToggle() {
    const toggleInput = document.querySelector('.alert-toggle-input');
    if (toggleInput) {
        toggleInput.addEventListener('change', function() {
            const status = this.checked ? 'enabled' : 'disabled';
            showNotification(`Alerts ${status}`, 'info');
            // Store preference in localStorage
            localStorage.setItem('alertsEnabled', this.checked);
        });

        // Restore preference from localStorage
        const savedPreference = localStorage.getItem('alertsEnabled');
        if (savedPreference !== null) {
            toggleInput.checked = savedPreference === 'true';
        }
    }
}

/**
 * Initialize Safety Checklist
 */
function initializeSafetyChecklist() {
    const checkboxes = document.querySelectorAll('.safety-checkbox');
    
    checkboxes.forEach(checkbox => {
        // Restore checked state from localStorage
        const savedState = localStorage.getItem(`safety-${checkbox.id}`);
        if (savedState !== null) {
            checkbox.checked = savedState === 'true';
        }

        checkbox.addEventListener('change', function() {
            // Save state to localStorage
            localStorage.setItem(`safety-${this.id}`, this.checked);
            
            // Check if all items are checked
            const allChecked = Array.from(checkboxes).every(cb => cb.checked);
            if (allChecked) {
                showNotification('Great! You\'ve completed all safety preparations.', 'success');
            }
        });
    });
}

/**
 * Initialize Card Interactions
 */
function initializeCardInteractions() {
    const cards = document.querySelectorAll('.alert-card, .contact-card');
    
    cards.forEach(card => {
        // Add keyboard accessibility
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                this.focus();
            }
        });

        // Add click handler for card details
        card.addEventListener('click', function() {
            const title = this.querySelector('h3') ? this.querySelector('h3').textContent : '';
            if (title) {
                showNotification(`Viewing: ${title}`, 'info');
            }
        });
    });
}

/**
 * Show Notification
 * @param {string} message - The notification message
 * @param {string} type - The notification type: 'info', 'success', 'warning', 'error'
 */
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles dynamically if not present
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 1rem 1.5rem;
                border-radius: 8px;
                font-weight: 600;
                z-index: 9999;
                animation: slideInRight 0.3s ease-out;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            }
            
            .notification-info {
                background-color: #cfe2ff;
                color: #084298;
                border: 1px solid #b6d4fe;
            }
            
            .notification-success {
                background-color: #d1e7dd;
                color: #0f5132;
                border: 1px solid #badbcc;
            }
            
            .notification-warning {
                background-color: #fff3cd;
                color: #664d03;
                border: 1px solid #ffecb5;
            }
            
            .notification-error {
                background-color: #f8d7da;
                color: #842029;
                border: 1px solid #f5c2c7;
            }
            
            @keyframes slideInRight {
                from {
                    opacity: 0;
                    transform: translateX(100px);
                }
                to {
                    opacity: 1;
                    transform: translateX(0);
                }
            }
            
            @keyframes slideOutRight {
                from {
                    opacity: 1;
                    transform: translateX(0);
                }
                to {
                    opacity: 0;
                    transform: translateX(100px);
                }
            }
            
            .notification.removing {
                animation: slideOutRight 0.3s ease-out forwards;
            }
            
            @media (max-width: 768px) {
                .notification {
                    top: 10px;
                    right: 10px;
                    left: 10px;
                    width: auto;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto-remove notification after 4 seconds
    setTimeout(() => {
        notification.classList.add('removing');
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 4000);
}

/**
 * Filter alerts by location
 * @param {string} location - The location to filter by
 */
function filterAlertsByLocation(location) {
    const cards = document.querySelectorAll('.alert-card');
    
    cards.forEach(card => {
        if (location === 'all') {
            card.style.display = '';
        } else {
            const description = card.querySelector('.alert-description').textContent.toLowerCase();
            if (description.includes(location.toLowerCase())) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

/**
 * Search alerts
 * @param {string} searchTerm - The search term
 */
function searchAlerts(searchTerm) {
    const cards = document.querySelectorAll('.alert-card');
    const term = searchTerm.toLowerCase();
    
    cards.forEach(card => {
        const title = card.querySelector('.alert-title').textContent.toLowerCase();
        const description = card.querySelector('.alert-description').textContent.toLowerCase();
        
        if (title.includes(term) || description.includes(term)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

/**
 * Get emergency contact by type
 * @param {string} type - The contact type
 */
function getEmergencyContact(type) {
    const contacts = {
        'police': '911',
        'fire': '999',
        'ambulance': '117',
        'barangay': '(02) 1234-5678',
        'health': '(02) 8765-4321',
        'disaster': '1-800-RESCUE'
    };
    
    return contacts[type.toLowerCase()] || 'Contact not found';
}

/**
 * Share alert via social media or email
 * @param {string} alertTitle - The alert title
 * @param {string} alertDescription - The alert description
 */
function shareAlert(alertTitle, alertDescription) {
    const shareText = `${alertTitle}: ${alertDescription}`;
    const encodedText = encodeURIComponent(shareText);
    
    // Create share options
    const shareOptions = {
        'facebook': `https://www.facebook.com/sharer/sharer.php?quote=${encodedText}`,
        'twitter': `https://twitter.com/intent/tweet?text=${encodedText}`,
        'email': `mailto:?subject=${encodeURIComponent(alertTitle)}&body=${encodedText}`
    };
    
    showNotification('Share feature coming soon!', 'info');
}

/**
 * Print alerts
 */
function printAlerts() {
    window.print();
}

/**
 * Download alerts as PDF
 */
function downloadAlertsAsPDF() {
    const content = document.querySelector('.main-content').innerText;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `alerts-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Alerts downloaded successfully!', 'success');
}

// Make functions globally available
window.filterAlertsByLocation = filterAlertsByLocation;
window.searchAlerts = searchAlerts;
window.getEmergencyContact = getEmergencyContact;
window.shareAlert = shareAlert;
window.printAlerts = printAlerts;
window.downloadAlertsAsPDF = downloadAlertsAsPDF;
