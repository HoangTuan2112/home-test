# Demo Component Matching (Ghép nối)

**Hometest: Junior Frontend Developer (ReactJS)**

---

## 👨‍💻 Thông tin cá nhân

**Họ và tên:** Nguyễn Hoàng Tuấn 
**Email:** tuanxyz113@gmail.com  
**GitHub:** https://github.com/HoangTuan2112

---

## 📝 Mô tả dự án

Dự án này là một component **Matching Question** (Câu hỏi ghép nối) được xây dựng bằng **ReactJS** (Next.js 15 với React 19). Component cho phép người dùng ghép nối các mục từ cột trái với cột phải thông qua hai phương thức tương tác:

1. **Click to Match** - Nhấn chọn
2. **Drag and Drop** - Kéo và thả


## 🚀 Hướng dẫn cài đặt và chạy dự án

### Yêu cầu hệ thống

- **Node.js**: >= 18.x
- **npm** hoặc **yarn** hoặc **pnpm** hoặc **bun**

### Bước 1: Clone repository

```bash
git clone https://github.com/HoangTuan2112/home-work
cd homework
```

### Bước 2: Cài đặt dependencies

```bash
npm install
# hoặc
yarn install
# hoặc
pnpm install
# hoặc
bun install
```

### Bước 3: Chạy development server

```bash
npm run dev
# hoặc
yarn dev
# hoặc
pnpm dev
# hoặc
bun dev
```

### Bước 4: Mở trình duyệt

Mở [http://localhost:3000](http://localhost:3000) để xem kết quả.

---

## 💡 Giải pháp kỹ thuật

### Matching Logic

**Quy tắc ghép nối:**
1. Một mục bên trái chỉ có thể ghép với một mục bên phải
2. Một mục bên phải chỉ có thể ghép với một mục bên trái
3. Khi ghép mới, các ghép nối cũ liên quan sẽ tự động bị xóa
4. Người dùng có thể xóa các cặp đã ghép bất cứ lúc nào

### State Management

State được quản lý ở cấp component với `useState` hook. Mỗi khi state thay đổi:
1. Component tự động re-render
2. Console log được gọi qua `useEffect`
3. Callback `onMatchChange` được gọi (nếu có)


## 🎮 Hướng dẫn sử dụng

### Phương pháp 1: Click to Match

1. Nhấn vào một mục ở **cột trái** → Mục sẽ được highlight màu xanh
2. Nhấn vào một mục ở **cột phải** → Cặp ghép nối được tạo
3. Nhấn vào nút **✕** để xóa cặp ghép nối

### Phương pháp 2: Drag and Drop

1. Nhấn giữ chuột vào một mục (trái hoặc phải)
2. Kéo đến mục muốn ghép ở cột đối diện
3. Thả chuột để hoàn thành ghép nối

### Xem kết quả

- **Visual**: Xem các cặp đã ghép trong phần "Current Answer State"
- **JSON**: Xem state dưới dạng JSON format
- **Console**: Mở DevTools (F12) để xem console logs



**Cảm ơn đã xem xét dự án của em! 🙏**
