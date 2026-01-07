// Content Script - Chạy trên mỗi trang web
// Nhận thông tin từ background script

chrome.storage.local.get(['vpnEnabled', 'vpnServer'], (result) => {
  if (result.vpnEnabled && result.vpnServer !== 'off') {
    // Thêm thông báo nhỏ vào trang
    console.log(`%c VPN Extension: Đang bảo vệ kết nối của bạn 🔒`, 
      'background: #4ade80; color: white; padding: 10px; border-radius: 5px;');
    
    // Ghi log thông tin kết nối
    console.log({
      status: 'VPN Active',
      extension: 'VPN Extension v1.0',
      note: 'Đây là demo giáo dục'
    });
  }
});

// Lắng nghe thay đổi storage
chrome.storage.onChanged.addListener((changes) => {
  if (changes.vpnEnabled || changes.vpnServer) {
    console.log('VPN status updated:', changes);
  }
});
