/**
 * Phantom Phisher Guardian - Popup Script
 * Shows statistics in extension popup
 */

const STORAGE_KEY = 'phantom_phisher_stats';

// Load and display stats
function loadStats() {
  chrome.storage.local.get([STORAGE_KEY], (result) => {
    const stats = result[STORAGE_KEY] || {
      emailsScanned: 0,
      threatsDetected: 0,
      lastScan: null
    };

    // Update UI
    document.getElementById('scanned').textContent = stats.emailsScanned;
    document.getElementById('blocked').textContent = stats.threatsDetected;
    
    if (stats.lastScan) {
      const lastScanDate = new Date(stats.lastScan);
      const now = new Date();
      const diffMinutes = Math.floor((now - lastScanDate) / 1000 / 60);
      
      if (diffMinutes < 1) {
        document.getElementById('lastScan').textContent = 'Just now';
      } else if (diffMinutes < 60) {
        document.getElementById('lastScan').textContent = `${diffMinutes}m ago`;
      } else {
        const diffHours = Math.floor(diffMinutes / 60);
        document.getElementById('lastScan').textContent = `${diffHours}h ago`;
      }
    } else {
      document.getElementById('lastScan').textContent = 'Never';
    }
  });
}

// Check if ML service is running
async function checkMLService() {
  try {
    const response = await fetch('http://localhost:8000/health');
    if (response.ok) {
      document.getElementById('status').className = 'status active';
      document.getElementById('status').textContent = '✅ Active - Protecting your inbox';
    } else {
      throw new Error('Service not responding');
    }
  } catch (error) {
    document.getElementById('status').className = 'status inactive';
    document.getElementById('status').textContent = '⚠️ ML Service offline';
  }
}

// Initialize
loadStats();
checkMLService();

// Refresh stats every 5 seconds
setInterval(loadStats, 5000);
