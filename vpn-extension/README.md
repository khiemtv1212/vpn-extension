# VPN Extension - Hướng dẫn học tập

## 📚 Cấu trúc dự án

```
vpn-extension/
├── manifest.json      # Cấu hình extension (rất quan trọng!)
├── popup.html         # Giao diện popup khi click vào icon
├── popup.js           # Logic cho popup
├── background.js      # Service Worker - xử lý nền
├── content.js         # Script chạy trên trang web
└── README.md          # File này
```

## 🔧 Các thành phần chính

### 1. **manifest.json**
- Tệp cấu hình chính của extension
- Định nghĩa quyền truy cập, scripts, popup, icons
- Version 3 là tiêu chuẩn mới nhất

### 2. **popup.html + popup.js**
- Giao diện người dùng khi click icon
- Cho phép chọn server và bật/tắt VPN
- Hiển thị IP hiện tại

### 3. **background.js** (Service Worker)
- Chạy nền, không cần trang web
- Xử lý logic VPN chính
- Lắng nghe tin nhắn từ popup
- Thay đổi headers của request

### 4. **content.js**
- Script chạy trên mỗi trang web
- Ghi log thông tin VPN
- Tương tác với DOM của trang

## 🚀 Cách sử dụng

### 1. **Cài đặt trên Chrome**
   - Mở Chrome, vào `chrome://extensions/`
   - Bật "Developer mode" (góc phải trên)
   - Bấm "Load unpacked"
   - Chọn thư mục `vpn-extension`

### 2. **Sử dụng Extension**
   - Click icon extension trên thanh công cụ
   - Chọn server (US, UK, JP, DE, SG)
   - Click "Bật VPN"
   - Thấy icon thay đổi khi VPN active

## 📖 Những khái niệm quan trọng

### Message Passing (Truyền tin nhắn)
```javascript
// Gửi tin từ popup đến background
chrome.runtime.sendMessage({
  action: 'toggleVPN',
  enabled: true,
  server: 'us'
});

// Nhận tin trong background.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleVPN') {
    // Xử lý yêu cầu
  }
});
```

### Storage (Lưu trữ dữ liệu)
```javascript
// Lưu trữ
chrome.storage.local.set({ vpnEnabled: true, vpnServer: 'us' });

// Lấy dữ liệu
chrome.storage.local.get(['vpnEnabled'], (result) => {
  console.log(result.vpnEnabled);
});
```

### Web Request (Thay đổi request)
```javascript
chrome.webRequest.onBeforeSendHeaders.addListener(
  (details) => {
    // Thay đổi headers của request
    // Thêm X-Forwarded-For, User-Agent, v.v.
  },
  { urls: ['<all_urls>'] },
  ['blocking', 'requestHeaders']
);
```

## 🎓 Những điều để học tiếp

1. **Thêm chức năng:**
   - Tạo real VPN backend với Node.js
   - Thêm split tunneling (chọn app nào dùng VPN)
   - Log lịch sử kết nối

2. **Cải thiện giao diện:**
   - Dùng React hoặc Vue.js
   - Thêm darkmode
   - Biểu đồ thống kê traffic

3. **Bảo mật:**
   - Mã hóa dữ liệu lưu trữ
   - DNS leak protection
   - WebRTC leak detection

4. **Hiệu suất:**
   - Tối ưu request filtering
   - Cache servers
   - Memory optimization

## 🔍 Debug

Mở **Chrome DevTools** cho extension:
1. `chrome://extensions/`
2. Tìm extension của bạn
3. Click "background page" để debug Service Worker
4. Mở popup, nhấn F12 để debug popup script

## ⚠️ Lưu ý

- Đây là **demo giáo dục**, không phải VPN thực tế
- Không có mã hóa thực sự hoặc bảo vệ quyền riêng tư
- Chỉ giả lập IP bằng headers (dễ dàng bị phát hiện)
- Để tạo VPN thực, cần server backend, VPN protocol (OpenVPN, WireGuard)

## 📝 Bước tiếp theo

1. Sửa đổi extension theo ý muốn
2. Thêm tính năng mới
3. Học về VPN protocols (OpenVPN, WireGuard, IKEv2)
4. Tạo backend server cho extension

---

**Happy learning! 🎉**
