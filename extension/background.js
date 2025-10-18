/**
 * Phantom Phisher Guardian - Background Service Worker
 */

// Listen for extension install
chrome.runtime.onInstalled.addListener(() => {
  console.log('👻 Phantom Phisher Guardian installed!');
  
  // Initialize storage
  chrome.storage.local.set({
    phantom_phisher_stats: {
      emailsScanned: 0,
      threatsDetected: 0,
      lastScan: null
    }
  });
});

// Listen for messages from content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'updateStats') {
    chrome.storage.local.get(['phantom_phisher_stats'], (result) => {
      const stats = result.phantom_phisher_stats || {};
      const updatedStats = { ...stats, ...request.stats };
      chrome.storage.local.set({ phantom_phisher_stats: updatedStats });
      sendResponse({ success: true });
    });
    return true; // Keep channel open for async response
  }
});
