// Service Worker - Xử lý logic VPN nền
const vpnServers = {
  us: { ip: "45.76.123.45", location: "New York, USA" },
  uk: { ip: "185.234.219.11", location: "London, UK" },
  jp: { ip: "192.241.209.12", location: "Tokyo, Japan" },
  de: { ip: "185.102.216.30", location: "Berlin, Germany" },
  sg: { ip: "45.76.99.100", location: "Singapore" }
};

let vpnActive = false;
let currentServer = 'off';

// Lắng nghe tin nhắn từ popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleVPN') {
    vpnActive = request.enabled;
    currentServer = request.server;
    
    if (vpnActive && currentServer !== 'off') {
      activateVPN(request.server);
      console.log(`VPN activated: ${vpnServers[request.server].location}`);
    } else {
      deactivateVPN();
      console.log('VPN deactivated');
    }
    
    sendResponse({ status: 'success' });
  } 
  else if (request.action === 'changeServer') {
    currentServer = request.server;
    if (vpnActive && currentServer !== 'off') {
      activateVPN(request.server);
    }
    sendResponse({ status: 'success' });
  }
});

// Kích hoạt VPN
function activateVPN(server) {
  const serverInfo = vpnServers[server];
  
  // Log kích hoạt
  console.log(`
    ╔════════════════════════════════════╗
    ║       VPN ACTIVATED                ║
    ║  Server: ${serverInfo.location.padEnd(20)}║
    ║  IP: ${serverInfo.ip}         ║
    ║  Status: 🟢 CONNECTED              ║
    ╚════════════════════════════════════╝
  `);

  // Thay đổi User-Agent (giả lập)
  const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) VPN-Extension/1.0';
  
  // Lắng nghe các yêu cầu HTTP
  chrome.webRequest.onBeforeSendHeaders.addListener(
    (details) => {
      const headers = details.requestHeaders;
      
      // Thêm/thay đổi header để giả lập VPN
      headers.forEach(header => {
        if (header.name === 'User-Agent') {
          header.value = userAgent;
        }
      });

      // Thêm custom header
      headers.push({
        name: 'X-Forwarded-For',
        value: serverInfo.ip
      });

      return { requestHeaders: headers };
    },
    { urls: ['<all_urls>'] },
    ['blocking', 'requestHeaders']
  );

  // Cập nhật icon extension
  chrome.action.setBadgeText({ text: '✓' });
  chrome.action.setBadgeBackgroundColor({ color: '#4ade80' });
}

// Vô hiệu hóa VPN
function deactivateVPN() {
  // Dừng chặn yêu cầu
  chrome.webRequest.onBeforeSendHeaders.removeListener(activateVPN);
  
  console.log(`
    ╔════════════════════════════════════╗
    ║       VPN DEACTIVATED              ║
    ║  Status: 🔴 DISCONNECTED           ║
    ╚════════════════════════════════════╝
  `);

  // Xóa badge icon
  chrome.action.setBadgeText({ text: '' });
}

// Khởi tạo khi extension được load
chrome.runtime.onInstalled.addListener(() => {
  console.log('VPN Extension installed');
  
  // Set icon mặc định
  chrome.action.setBadgeText({ text: '' });
  chrome.action.setBadgeBackgroundColor({ color: '#ef4444' });
});
