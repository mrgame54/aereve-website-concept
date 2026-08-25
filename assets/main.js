// Aereve Website - Core Utilities Only
// Only the download/notification/demo-modal helpers are used by the static pages
// The SPA-style loadPage/getHomeContent/etc. functions were removed (dead code - no #main-content element exists)

document.addEventListener('DOMContentLoaded', function() {
    initializeDownloads();
});

// Download functionality
function initializeDownloads() {
    // Document download mappings - point to actual assets
    const downloadMappings = {
        'hkma-report': 'assets/20251031-6-EN.pdf',
        'compliance-guide': 'assets/Leaflet2_final.pdf',
        'web3-whitepaper': 'assets/Aereve_Citi_HKMA_Sandbox (1).pdf',
        'company-brochure': 'assets/Aereve_Media_Example_2024_26.pdf'
    };

    // Add click listeners to download buttons
    document.addEventListener('click', function(e) {
        const target = e.target;

        // Handle download buttons with data-download attribute
        if (target.matches('[data-download]') || target.closest('[data-download]')) {
            e.preventDefault();
            const button = target.matches('[data-download]') ? target : target.closest('[data-download]');
            const downloadKey = button.getAttribute('data-download');

            if (downloadMappings[downloadKey]) {
                downloadFile(downloadMappings[downloadKey], getDownloadFilename(downloadKey));
            }
        }

        // Handle generic download buttons by text content
        if (target.textContent.includes('Download PDF') ||
            target.textContent.includes('Download Brochure') ||
            target.textContent.includes('Download Alert') ||
            target.textContent.includes('Download')) {
            e.preventDefault();

            // Determine which document to download based on context
            const pageContext = window.location.pathname;
            if (pageContext.includes('resources') || target.closest('.resource-item')) {
                const resourceItem = target.closest('.resource-item') || target.closest('.card');
                if (resourceItem) {
                    const title = resourceItem.querySelector('h3')?.textContent || '';
                    if (title.includes('HKMA')) {
                        downloadFile(downloadMappings['hkma-report'], 'HKMA_GenAI_Sandbox_Report.pdf');
                    } else if (title.includes('Multicultural')) {
                        downloadFile(downloadMappings['compliance-guide'], 'Multicultural_Compliance_Guide.pdf');
                    } else if (title.includes('Web3')) {
                        downloadFile(downloadMappings['web3-whitepaper'], 'Web3_Compliance_Whitepaper.pdf');
                    } else {
                        downloadFile(downloadMappings['company-brochure'], 'Aereve_Company_Brochure.pdf');
                    }
                }
            } else {
                // Default to company brochure
                downloadFile(downloadMappings['company-brochure'], 'Aereve_Company_Brochure.pdf');
            }
        }

        // Handle demo request buttons
        if (target.textContent.includes('Request Demo') ||
            target.textContent.includes('Schedule Demo') ||
            target.textContent.includes('Schedule a Demo')) {
            e.preventDefault();
            showDemoModal();
        }

        // Handle contact sales buttons
        if (target.textContent.includes('Contact Sales')) {
            e.preventDefault();
            window.location.href = 'contact.html';
        }
    });
}

function downloadFile(filePath, filename) {
    // Create a temporary link element
    const link = document.createElement('a');
    link.href = filePath;
    link.download = filename;
    link.style.display = 'none';

    // Add to DOM, click, and remove
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Show download notification
    showNotification('Download started: ' + filename, 'success');
}

function getDownloadFilename(downloadKey) {
    const filenames = {
        'hkma-report': 'HKMA_GenAI_Sandbox_Report.pdf',
        'compliance-guide': 'Multicultural_Compliance_Guide.pdf',
        'web3-whitepaper': 'Web3_Compliance_Whitepaper.pdf',
        'company-brochure': 'Aereve_Company_Brochure.pdf'
    };
    return filenames[downloadKey] || 'Aereve_Document.pdf';
}

function showDemoModal() {
    // Create demo request modal
    const modal = document.createElement('div');
    modal.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    modal.innerHTML = `
        <div class="bg-white rounded-lg p-8 max-w-md w-full mx-4">
            <h3 class="text-2xl font-bold text-gray-900 mb-4">Request a Demo</h3>
            <p class="text-gray-600 mb-6">Thank you for your interest! Please contact us to schedule a personalized demo.</p>
            <div class="space-y-4">
                <div>
                    <strong>Email:</strong> contact@aereve.com
                </div>
                <div>
                    <strong>Phone:</strong> Available on contact page
                </div>
            </div>
            <div class="flex gap-4 mt-6">
                <button onclick="window.location.href='contact.html'" class="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                    Contact Form
                </button>
                <button onclick="this.closest('.fixed').remove()" class="flex-1 border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50">
                    Close
                </button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white z-50 ${
        type === 'success' ? 'bg-green-600' :
        type === 'error' ? 'bg-red-600' : 'bg-blue-600'
    }`;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}