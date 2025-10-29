// Selection overlay for area screenshot
(function() {
  console.log('Selection overlay script loaded');
  
  // Remove any existing overlay
  const existingOverlay = document.getElementById('quiz-helper-overlay');
  if (existingOverlay) {
    existingOverlay.remove();
    console.log('Removed existing overlay');
  }

  let isSelecting = false;
  let startX = 0;
  let startY = 0;
  let overlay, selectionBox, instructions;

  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log('Selection overlay received message:', request);
    if (request.action === 'startSelection') {
      startAreaSelection(sendResponse);
      return true; // Keep the message channel open
    }
  });

  function startAreaSelection(callback) {
    console.log('Starting area selection...');
    
    // Create overlay
    overlay = document.createElement('div');
    overlay.id = 'quiz-helper-overlay';
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      z-index: 2147483647;
      cursor: crosshair;
    `;

    // Create selection box
    selectionBox = document.createElement('div');
    selectionBox.style.cssText = `
      position: fixed;
      border: 2px dashed #667eea;
      background: rgba(102, 126, 234, 0.1);
      display: none;
      z-index: 2147483648;
      pointer-events: none;
    `;

    // Create instructions
    instructions = document.createElement('div');
    instructions.style.cssText = `
      position: fixed;
      top: 20px;
      left: 50%;
      transform: translateX(-50%);
      background: #667eea;
      color: white;
      padding: 15px 30px;
      border-radius: 8px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 16px;
      font-weight: 500;
      z-index: 2147483649;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    instructions.textContent = 'Click and drag to select area • Press ESC to cancel';

    document.body.appendChild(overlay);
    document.body.appendChild(selectionBox);
    document.body.appendChild(instructions);

    // Mouse events
    overlay.addEventListener('mousedown', handleMouseDown);
    overlay.addEventListener('mousemove', handleMouseMove);
    overlay.addEventListener('mouseup', handleMouseUp);
    
    // Keyboard events
    document.addEventListener('keydown', handleKeyDown);

    function handleMouseDown(e) {
      isSelecting = true;
      startX = e.clientX;
      startY = e.clientY;
      
      selectionBox.style.left = startX + 'px';
      selectionBox.style.top = startY + 'px';
      selectionBox.style.width = '0px';
      selectionBox.style.height = '0px';
      selectionBox.style.display = 'block';
    }

    function handleMouseMove(e) {
      if (!isSelecting) return;

      const currentX = e.clientX;
      const currentY = e.clientY;

      const width = Math.abs(currentX - startX);
      const height = Math.abs(currentY - startY);
      const left = Math.min(currentX, startX);
      const top = Math.min(currentY, startY);

      selectionBox.style.left = left + 'px';
      selectionBox.style.top = top + 'px';
      selectionBox.style.width = width + 'px';
      selectionBox.style.height = height + 'px';
    }

    function handleMouseUp(e) {
      if (!isSelecting) return;
      isSelecting = false;

      const endX = e.clientX;
      const endY = e.clientY;

      const left = Math.min(startX, endX);
      const top = Math.min(startY, endY);
      const width = Math.abs(endX - startX);
      const height = Math.abs(endY - startY);

      console.log('Selection completed:', { left, top, width, height });
      
      cleanup();

      // Only proceed if selection has minimum size
      if (width > 20 && height > 20) {
        console.log('Valid selection, sending coordinates...');
        callback({
          coordinates: {
            x: left,
            y: top,
            width: width,
            height: height
          }
        });
      } else {
        console.log('Selection too small, cancelling');
        callback({ coordinates: null });
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        console.log('Selection cancelled by user (ESC)');
        cleanup();
        callback({ coordinates: null });
      }
    }

    function cleanup() {
      if (overlay) overlay.remove();
      if (selectionBox) selectionBox.remove();
      if (instructions) instructions.remove();
      document.removeEventListener('keydown', handleKeyDown);
    }
  }
})();
