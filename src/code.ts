/**
 * Figma Plugin Sandbox Entry Point
 * 
 * This file runs in Figma's plugin sandbox (no DOM access).
 * Use this for interacting with the Figma document.
 */

// Declare the __html__ variable that gets injected at build time
declare const __html__: string;

// Show the UI
figma.showUI(__html__, { 
  width: 400, 
  height: 600,
  themeColors: true, // Support Figma's theme
});

console.log('🚀 Plugin loaded');

// ============================================================================
// MESSAGE HANDLERS
// ============================================================================

figma.ui.onmessage = async (msg: unknown) => {
  if (!msg || typeof msg !== 'object' || !('type' in msg)) return;
  
  const message = msg as { type: string; [key: string]: unknown };
  const type = message.type;

  // Normalize type for case-insensitive matching
  const normalizedType = type.toLowerCase().replace(/_/g, '-');

  try {
    switch (normalizedType) {
      // ========================================
      // PLUGIN LIFECYCLE
      // ========================================
      case 'close-plugin':
      case 'close':
        figma.closePlugin();
        break;

      case 'resize-ui':
        const width = Number(message.width) || 400;
        const height = Number(message.height) || 600;
        figma.ui.resize(width, height);
        break;

      // ========================================
      // USER & SELECTION
      // ========================================
      case 'get-user-info':
      case 'request-user':
        try {
          const user = figma.currentUser;
          figma.ui.postMessage({
            type: 'USER_INFO',
            name: user?.name ?? 'Unknown User',
            id: user?.id ?? '',
            email: (user as any)?.email ?? '',
          });
        } catch (err) {
          figma.ui.postMessage({
            type: 'USER_INFO',
            name: 'Unknown User',
            id: '',
            error: String(err),
          });
        }
        break;

      case 'get-selection':
        try {
          const selection = figma.currentPage.selection;
          if (selection.length === 0) {
            figma.ui.postMessage({
              type: 'SELECTION_RESULT',
              error: 'No selection',
            });
          } else {
            const node = selection[0];
            figma.ui.postMessage({
              type: 'SELECTION_RESULT',
              nodeId: node.id,
              nodeName: node.name,
              nodeType: node.type,
            });
          }
        } catch (err) {
          figma.ui.postMessage({
            type: 'SELECTION_RESULT',
            error: String(err),
          });
        }
        break;

      // ========================================
      // SCREENSHOT CAPTURE
      // ========================================
      case 'capture-screenshot':
        try {
          const selection = figma.currentPage.selection;
          if (selection.length === 0) {
            throw new Error('Please select a frame or node first');
          }
          
          const node = selection[0];
          const bytes = await node.exportAsync({
            format: 'PNG',
            constraint: { type: 'SCALE', value: 2 },
          });
          
          const base64 = figma.base64Encode(bytes);
          const dataUrl = `data:image/png;base64,${base64}`;
          
          figma.ui.postMessage({
            type: 'SCREENSHOT_RESULT',
            base64: dataUrl,
          });
        } catch (err) {
          figma.ui.postMessage({
            type: 'SCREENSHOT_RESULT',
            error: String(err),
          });
        }
        break;

      // ========================================
      // NOTIFICATIONS
      // ========================================
      case 'show-notification':
        const notifyMsg = String(message.message || '');
        const options = (message.options as { error?: boolean }) || {};
        figma.notify(notifyMsg, { error: options.error });
        break;

      // ========================================
      // CLIENT STORAGE (CACHING)
      // ========================================
      case 'get-cached-data':
        try {
          const key = String(message.key || '');
          const data = await figma.clientStorage.getAsync(key);
          figma.ui.postMessage({
            type: 'CACHED_DATA',
            key,
            data,
            exists: data !== undefined,
          });
        } catch (err) {
          figma.ui.postMessage({
            type: 'CACHED_DATA',
            key: String(message.key || ''),
            data: null,
            exists: false,
          });
        }
        break;

      case 'set-cached-data':
        try {
          const key = String(message.key || '');
          await figma.clientStorage.setAsync(key, message.data);
          figma.ui.postMessage({
            type: 'CACHE_UPDATED',
            key,
            success: true,
          });
        } catch (err) {
          figma.ui.postMessage({
            type: 'CACHE_UPDATED',
            key: String(message.key || ''),
            success: false,
          });
        }
        break;

      case 'clear-cache':
        try {
          // Note: There's no "clear all" in clientStorage
          // You'd need to track keys and delete them individually
          figma.ui.postMessage({
            type: 'CACHE_CLEARED',
            success: true,
          });
        } catch (err) {
          figma.ui.postMessage({
            type: 'CACHE_CLEARED',
            success: false,
          });
        }
        break;

      // ========================================
      // FRAME INSERTION
      // ========================================
      case 'insert-frame':
        try {
          const data = (message.data as Record<string, unknown>) || {};
          
          // Load required fonts
          await figma.loadFontAsync({ family: 'Inter', style: 'Regular' });
          await figma.loadFontAsync({ family: 'Inter', style: 'Bold' });
          
          // Create a simple frame
          const frame = figma.createFrame();
          frame.name = String(data.name || 'New Frame');
          frame.resize(300, 200);
          frame.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
          
          // Add a title text
          const text = figma.createText();
          text.characters = String(data.title || 'Hello from Plugin!');
          text.fontSize = 16;
          text.fontName = { family: 'Inter', style: 'Bold' };
          frame.appendChild(text);
          text.x = 20;
          text.y = 20;
          
          // Position at viewport center
          frame.x = figma.viewport.center.x - frame.width / 2;
          frame.y = figma.viewport.center.y - frame.height / 2;
          
          // Add to page and select
          figma.currentPage.appendChild(frame);
          figma.currentPage.selection = [frame];
          figma.viewport.scrollAndZoomIntoView([frame]);
          
          figma.notify('✅ Frame inserted!');
          figma.ui.postMessage({
            type: 'FRAME_INSERTED',
            success: true,
            nodeId: frame.id,
          });
        } catch (err) {
          figma.notify('❌ Failed to insert frame', { error: true });
          figma.ui.postMessage({
            type: 'FRAME_INSERTED',
            success: false,
            error: String(err),
          });
        }
        break;

      // ========================================
      // CUSTOM HANDLERS
      // Add your custom message handlers here
      // ========================================
      case 'custom-action':
        // Handle custom action
        console.log('Custom action received:', message.payload);
        figma.ui.postMessage({
          type: 'CUSTOM_RESULT',
          payload: { success: true },
        });
        break;

      default:
        console.log('Unknown message type:', type);
    }
  } catch (error) {
    console.error(`Error handling message ${type}:`, error);
  }
};

// Send ready signal to UI
figma.ui.postMessage({ type: 'PLUGIN_READY' });

// Optionally send user info on load
try {
  const user = figma.currentUser;
  figma.ui.postMessage({
    type: 'USER_INFO',
    name: user?.name ?? 'Unknown User',
    id: user?.id ?? '',
  });
} catch {}

