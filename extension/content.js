/**
 * Phantom Phisher Guardian - Content Script
 * Runs on Gmail pages to detect phishing emails
 */

// Configuration
const ML_SERVICE_URL = 'http://localhost:8000';
const SCAN_INTERVAL = 3000; // Scan every 3 seconds
const STORAGE_KEY = 'phantom_phisher_stats';

// Statistics
let stats = {
  emailsScanned: 0,
  threatsDetected: 0,
  lastScan: null
};

// Load stats from storage
chrome.storage.local.get([STORAGE_KEY], (result) => {
  if (result[STORAGE_KEY]) {
    stats = result[STORAGE_KEY];
  }
});

// Save stats to storage
function saveStats() {
  chrome.storage.local.set({ [STORAGE_KEY]: stats });
}

/**
 * Extract email content from Gmail DOM
 */
function extractEmailContent(emailElement) {
  try {
    // Find sender email
    const senderElement = emailElement.querySelector('[email]');
    const sender = senderElement ? senderElement.getAttribute('email') : 'unknown@unknown.com';
    
    // Find subject (usually in aria-label or title)
    const subjectElement = emailElement.querySelector('[data-subject]') || 
                          emailElement.querySelector('h2') ||
                          emailElement.querySelector('[role="heading"]');
    const subject = subjectElement ? (subjectElement.getAttribute('data-subject') || subjectElement.textContent.trim()) : 'No Subject';
    
    // Get email body text
    const bodyElement = emailElement.querySelector('[data-message-id]') || 
                       emailElement.querySelector('.a3s') ||
                       emailElement;
    const body = bodyElement ? bodyElement.innerText.substring(0, 1000) : ''; // Limit to 1000 chars
    
    return { subject, body, sender };
  } catch (error) {
    console.error('Error extracting email:', error);
    return null;
  }
}

/**
 * Call ML service to classify email
 */
async function classifyEmail(email) {
  try {
    const response = await fetch(`${ML_SERVICE_URL}/predict`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(email),
    });
    
    if (!response.ok) {
      throw new Error(`ML service error: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error calling ML service:', error);
    return null;
  }
}

/**
 * Add warning banner to suspicious email
 */
function addWarningBanner(emailElement, prediction) {
  // Check if already marked
  if (emailElement.dataset.phantomPhisherScanned) {
    return;
  }
  
  emailElement.dataset.phantomPhisherScanned = 'true';
  stats.emailsScanned++;
  
  const probability = prediction.phishing_probability;
  
  // Only show warning if probability is above threshold
  if (probability > 0.6) {
    stats.threatsDetected++;
    saveStats();
    
    // Create warning banner
    const banner = document.createElement('div');
    banner.className = 'phantom-phisher-warning';
    banner.innerHTML = `
      <div class="phantom-phisher-banner ${probability > 0.8 ? 'high-risk' : 'medium-risk'}">
        <div class="banner-icon">⚠️</div>
        <div class="banner-content">
          <div class="banner-title">
            ${probability > 0.8 ? '🚨 High Risk' : '⚠️ Suspicious'} - Potential Phishing Email
          </div>
          <div class="banner-subtitle">
            AI Confidence: ${(probability * 100).toFixed(0)}% | ${prediction.confidence} risk
          </div>
          <div class="banner-indicators">
            ${prediction.indicators.slice(0, 3).join(' • ')}
          </div>
        </div>
        <div class="banner-ghost">👻</div>
      </div>
    `;
    
    // Insert banner at the top of email
    emailElement.style.border = probability > 0.8 ? '3px solid #ef4444' : '2px solid #f59e0b';
    emailElement.style.borderRadius = '8px';
    emailElement.style.backgroundColor = probability > 0.8 ? '#fef2f2' : '#fffbeb';
    emailElement.prepend(banner);
    
    // Add hover tooltip
    emailElement.title = `Phantom Phisher detected: ${prediction.indicators.join(', ')}`;
  } else {
    // Mark as safe (subtle indicator)
    const safeBadge = document.createElement('div');
    safeBadge.className = 'phantom-phisher-safe';
    safeBadge.innerHTML = `<span title="Scanned by Phantom Phisher - Looks safe">✅</span>`;
    emailElement.style.position = 'relative';
    emailElement.appendChild(safeBadge);
  }
  
  saveStats();
}

/**
 * Scan all visible emails
 */
async function scanEmails() {
  // Find all email elements in Gmail
  // Gmail's DOM structure varies, so we look for common patterns
  const emailSelectors = [
    '[data-message-id]',           // Individual emails
    '.a3s.aiL',                    // Email body container
    'div[role="listitem"]',        // Inbox list items
    'tr.zA',                       // Traditional view emails
  ];
  
  const emails = [];
  for (const selector of emailSelectors) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
      if (!el.dataset.phantomPhisherScanned) {
        emails.push(el);
      }
    });
  }
  
  console.log(`Phantom Phisher: Found ${emails.length} new emails to scan`);
  
  // Scan each email
  for (const emailElement of emails.slice(0, 5)) { // Limit to 5 at a time
    const emailContent = extractEmailContent(emailElement);
    
    if (emailContent && emailContent.body.length > 10) {
      const prediction = await classifyEmail(emailContent);
      
      if (prediction) {
        addWarningBanner(emailElement, prediction);
      }
    }
  }
  
  stats.lastScan = new Date().toISOString();
  saveStats();
}

/**
 * Initialize the extension
 */
function init() {
  console.log('👻 Phantom Phisher Guardian activated on Gmail');
  
  // Initial scan
  setTimeout(scanEmails, 2000);
  
  // Periodic scanning
  setInterval(scanEmails, SCAN_INTERVAL);
  
  // Listen for navigation changes (Gmail is a SPA)
  let lastUrl = location.href;
  new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
      lastUrl = url;
      console.log('Gmail navigation detected, rescanning...');
      setTimeout(scanEmails, 1000);
    }
  }).observe(document, { subtree: true, childList: true });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
