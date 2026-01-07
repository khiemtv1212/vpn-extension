// Danh sách VPN server giả (chỉ để demo)
const vpnServers = {
  us: { ip: "45.76.123.45", location: "New York, USA", country: "🇺🇸" },
  uk: { ip: "185.234.219.11", location: "London, UK", country: "🇬🇧" },
  jp: { ip: "192.241.209.12", location: "Tokyo, Japan", country: "🇯🇵" },
  de: { ip: "185.102.216.30", location: "Berlin, Germany", country: "🇩🇪" },
  sg: { ip: "45.76.99.100", location: "Singapore", country: "🇸🇬" }
};

// Lấy IP thực của người dùng
async function getRealIP() {
  try {
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    return data.ip;
  } catch (error) {
    console.log("Không thể lấy IP:", error);
    return "Không xác định";
  }
}

// Cập nhật hiển thị IP
async function updateIPDisplay() {
  const ip = await getRealIP();
  document.getElementById('ipAddress').textContent = ip;
}

// Khởi tạo khi mở popup
document.addEventListener('DOMContentLoaded', async () => {
  updateIPDisplay();
  
  // Lấy trạng thái từ storage
  chrome.storage.local.get(['vpnEnabled', 'vpnServer'], (result) => {
    const enabled = result.vpnEnabled || false;
    const server = result.vpnServer || 'off';
    
    document.getElementById('serverSelect').value = server;
    updateUI(enabled, server);
  });
});

// Xử lý thay đổi server
document.getElementById('serverSelect').addEventListener('change', (e) => {
  const server = e.target.value;
  const isEnabled = server !== 'off';
  
  chrome.storage.local.set({ vpnServer: server, vpnEnabled: isEnabled });
  updateUI(isEnabled, server);
  
  // Gửi thông báo đến background.js
  chrome.runtime.sendMessage({
    action: 'changeServer',
    server: server
  });
});

// Xử lý nút bật/tắt
document.getElementById('toggleBtn').addEventListener('click', () => {
  chrome.storage.local.get(['vpnEnabled'], (result) => {
    const currentState = result.vpnEnabled || false;
    const newState = !currentState;
    const server = newState ? document.getElementById('serverSelect').value : 'off';
    
    if (newState && server === 'off') {
      alert('Vui lòng chọn một server');
      return;
    }
    
    chrome.storage.local.set({ vpnEnabled: newState, vpnServer: server });
    updateUI(newState, server);
    
    chrome.runtime.sendMessage({
      action: 'toggleVPN',
      enabled: newState,
      server: server
    });
  });
});

// Cập nhật giao diện
function updateUI(enabled, server) {
  const btn = document.getElementById('toggleBtn');
  const statusDot = document.getElementById('statusDot');
  const statusText = document.getElementById('statusText');
  
  if (enabled && server !== 'off') {
    btn.textContent = '❌ Tắt VPN';
    btn.classList.remove('off');
    statusDot.classList.remove('inactive');
    statusDot.classList.add('active');
    statusText.textContent = `✓ Đã bật - ${vpnServers[server]?.country || ''} ${vpnServers[server]?.location || ''}`;
  } else {
    btn.textContent = '✓ Bật VPN';
    btn.classList.add('off');
    statusDot.classList.add('inactive');
    statusDot.classList.remove('active');
    statusText.textContent = 'Đã tắt';
  }
}
