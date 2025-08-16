// Throttled auto-capture of selected text on mouseup.
// Sends text to background, which opens side panel and forwards to it.

let selectionTimer;

function getSelectionText() {
  try {
    return window.getSelection().toString().trim();
  } catch {
    return '';
  }
}

function handleMouseUp() {
  clearTimeout(selectionTimer);
  selectionTimer = setTimeout(() => {
    const txt = getSelectionText();
    if (txt && txt.length > 0 && txt.length < 1000) {
      chrome.runtime.sendMessage({ type: 'NOTESNATCH_SELECTION', text: txt });
      // (Optionally clear selection – leaving it to the page)
      // window.getSelection()?.removeAllRanges();
    }
  }, 120);
}

document.addEventListener('mouseup', handleMouseUp, { passive: true });

// Also expose a context-menu like shortcut via key (Ctrl+Shift+Y) if you want (commented):
// document.addEventListener('keydown', (e) => {
//   if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'y') {
//     const txt = getSelectionText();
//     if (txt) chrome.runtime.sendMessage({ type: 'NOTESNATCH_SELECTION', text: txt });
//   }
// });
