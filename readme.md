````md
# 🚀 DashFlow Admin Dashboard

A modern **Glassmorphism Admin Dashboard** built with pure HTML, CSS, and JavaScript.

Designed with a premium SaaS-style UI featuring animated statistics, charts, notifications, responsive layouts, dark/light mode, and a fully interactive dashboard experience.

---

## ✨ Features

### 🎨 UI & Design
- Glassmorphism Design
- Modern SaaS Layout
- Responsive Design
- Animated Background Blobs
- Smooth Transitions & Hover Effects
- Mobile Friendly Interface

### 📊 Dashboard Analytics
- Revenue Cards
- Users Statistics
- Sales Tracking
- Growth Metrics
- Animated Counters

### 📈 Charts
- Revenue Line Chart
- Sales Bar Chart
- Chart.js Integration

### 📋 Orders Management
- Recent Orders Table
- Search Filtering
- Dynamic Rendering
- Status Indicators

### 🔔 Notifications
- Notification Dropdown
- Real-time Counter Badge
- Clear Notifications Button

### 👤 User Profile
- Profile Dropdown Menu
- Settings Access
- Logout Button

### 🌗 Theme System
- Dark Mode
- Light Mode
- Theme Persistence using LocalStorage

### 📁 Data Management
- Fake API Simulation
- Dynamic Dashboard Loading
- CSV Export for Orders

### ⚡ UX Features
- Loading Skeleton Screen
- Toast Notifications
- Sidebar Collapse
- Mobile Sidebar
- Overlay Navigation

---

# 📂 Project Structure

```bash
dashboard/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   └── app.js
│
├── assets/
│   ├── images/
    |── logo.svg
│    
└── README.md
````

---

# 🛠 Technologies Used

* HTML5
* CSS3
* JavaScript (ES6+)
* Chart.js
* Font Awesome
* LocalStorage API

---

# 🎯 Components

## Sidebar

```text
Logo
Dashboard
Analytics
Users
Orders
Settings
```

### Features

* Responsive
* Collapsible
* Active Link States
* Mobile Drawer

---

## Navbar

```text
Search
Theme Toggle
Notifications
Profile
```

### Features

* Live Search
* Theme Switcher
* Notification Center
* User Dropdown

---

## Statistics Cards

```text
Revenue
Users
Sales
Growth
```

### Features

* Animated Counters
* Trend Indicators
* Gradient Icons

---

## Charts Section

### Revenue Chart

```text
Line Chart
```

Shows monthly revenue growth.

### Sales Chart

```text
Bar Chart
```

Shows product sales performance.

---

## Orders Table

Columns:

```text
Order ID
Customer
Product
Status
Amount
```

Features:

* Search Filter
* Dynamic Rendering
* CSV Export

---

# ⚙️ JavaScript Features

## Sidebar Management

```js
openSidebar()
closeSidebar()
toggleSidebarCollapse()
```

---

## Theme Management

```js
setTheme()
toggleTheme()
```

Stored automatically inside:

```text
localStorage
```

---

## Notifications

```js
renderNotifications()
clearNotifications()
```

---

## Search

```js
filterOrdersTable()
```

Searches through:

* Order ID
* Customer Name
* Product Name
* Status

---

## CSV Export

```js
exportOrdersToCSV()
```

Downloads:

```text
recent-orders.csv
```

---

## Fake API

Simulates a backend request using:

```js
setTimeout()
Promise()
async/await
```

Example:

```js
fetchFakeOrders()
```

---

## Animated Counters

```js
animateCounters()
```

Uses:

```text
requestAnimationFrame()
```

for smooth animations.

---

## Toast Notifications

Types:

```text
Success
Info
Error
```

Example:

```js
showToast(
  "Dashboard Loaded",
  "Data loaded successfully",
  "success"
)
```

---

# 📱 Responsive Breakpoints

```css
1200px
992px
768px
480px
```

Optimized for:

* Desktop
* Laptop
* Tablet
* Mobile

---

# 🚀 Installation

Clone project:

```bash
git clone https://github.com/yourusername/dashflow-dashboard.git
```

Open folder:

```bash
cd dashflow-dashboard
```

Run:

```bash
index.html
```

Or use VS Code Live Server.

---

# 📦 Required CDN

## Font Awesome

```html
<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
/>
```

## Chart.js

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
```

---

# 🎨 Customization

## Change Primary Color

Inside:

```css
:root
```

```css
--primary: #7c5cff;
--primary-2: #4fd1ff;
```

---

## Change Logo

Replace:

```html
.sidebar__logo
```

with your own SVG or image.

---

## Add New Sidebar Item

```html
<li class="sidebar__item">
  <a href="#" class="sidebar__link">
    <i class="fa-solid fa-chart-line"></i>
    <span>Reports</span>
  </a>
</li>
```

---

## Add New Statistic Card

```html
<article class="card stat-card">
  ...
</article>
```

# 📄 License

MIT License

Free to use, modify, and distribute.

---

# 👨‍💻 Author

Built with ❤️ using HTML, CSS and JavaScript.

**DashFlow Admin Dashboard**

