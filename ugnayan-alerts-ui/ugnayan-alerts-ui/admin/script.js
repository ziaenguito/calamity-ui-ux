// ============================================
// ADMIN VIEW - CALAMITY ALERTS
// Interactive functionality
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    initializeAdmin();
});

function initializeAdmin() {
    // Initialize button event listeners
    initializeCreateAlertButton();
    initializeActionButtons();
    initializeCardInteractions();
}

/**
 * Initialize Create Alert Button
 */
function initializeCreateAlertButton() {
    const createBtn = document.querySelector('.btn-create-alert');
    if (createBtn) {
        createBtn.addEventListener('click', function() {
            showNotification('Create Alert feature coming soon!', 'info');
        });
    }
}

/**
 * Initialize Action Buttons (View Details, Edit, Delete)
 */
function initializeActionButtons() {
    const viewDetailsButtons = document.querySelectorAll('.btn-secondary');
    const deleteButtons = document.querySelectorAll('.btn-danger');

    viewDetailsButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            const card = this.closest('.alert-card');
            const title = card.querySelector('h3').textContent;
            if (this.textContent.includes('View Details')) {
                showNotification(`Viewing details for: ${title}`, 'info');
            } else if (this.textContent.includes('Edit')) {
                showNotification(`Editing: ${title}`, 'info');
            }
        });
    });

    deleteButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            const card = this.closest('.alert-card');
            const title = card.querySelector('h3').textContent;
            if (confirm(`Are you sure you want to delete "${title}"?`)) {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    card.remove();
                    showNotification(`Alert deleted: ${title}`, 'success');
                }, 300);
            }
        });
    });
}

/**
 * Initialize Card Interactions
 */
function initializeCardInteractions() {
    const cards = document.querySelectorAll('.alert-card');
    
    cards.forEach(card => {
        // Add keyboard accessibility
        card.setAttribute('tabindex', '0');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                this.focus();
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
 * Filter alerts by type
 * @param {string} type - The alert type: 'urgent', 'warning', 'info'
 */
function filterAlerts(type) {
    const cards = document.querySelectorAll('.alert-card');
    
    cards.forEach(card => {
        if (type === 'all') {
            card.style.display = '';
        } else {
            const cardType = card.className.match(/alert-card-(\w+)/);
            if (cardType && cardType[1] === type) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        }
    });
}

/**
 * Search alerts by title
 * @param {string} searchTerm - The search term
 */
function searchAlerts(searchTerm) {
    const cards = document.querySelectorAll('.alert-card');
    const term = searchTerm.toLowerCase();
    
    cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        const description = card.querySelector('.alert-description').textContent.toLowerCase();
        
        if (title.includes(term) || description.includes(term)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

/**
 * Export alerts data
 */
function exportAlertsData() {
    const cards = document.querySelectorAll('.alert-card');
    const data = [];
    
    cards.forEach(card => {
        const alertData = {
            title: card.querySelector('h3').textContent,
            description: card.querySelector('.alert-description').textContent,
            date: card.querySelector('.alert-date').textContent,
            badge: card.querySelector('.alert-badge').textContent,
            count: card.querySelector('.alert-count').textContent
        };
        data.push(alertData);
    });
    
    // Convert to JSON and download
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `calamity-alerts-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    showNotification('Alerts data exported successfully!', 'success');
}

// Make functions globally available
window.filterAlerts = filterAlerts;
window.searchAlerts = searchAlerts;
window.exportAlertsData = exportAlertsData;
