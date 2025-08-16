chrome.runtime.onInstalled.addListener(() => {
  console.log("NoteSnatch installed!");
});

chrome.action.onClicked.addListener((tab) => {
  chrome.sidePanel.open({ tabId: tab.id });
});

// Listen for content script requests
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "getSelection") {
    chrome.scripting.executeScript(
      {
        target: { tabId: sender.tab.id },
        func: () => window.getSelection().toString()
      },
      (results) => {
        sendResponse({ text: results[0].result });
      }
    );
    return true; // Keeps message channel open
  }
});
