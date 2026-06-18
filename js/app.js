/* =========================================================
   Admin Dashboard App
   Features:
   - Notifications dropdown
   - Profile dropdown
   - Search filtering for table
   - Export CSV for orders
   - Sidebar collapse / mobile open-close
   - Fake API data rendering
   - Loading skeleton
   - Toast notifications
   - Animated counters
   - Theme toggle (dark/light)
   - Chart.js charts
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* =========================================================
     DOM Elements
     ========================================================= */
  const body = document.body;

  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("overlay");
  const openSidebarBtn = document.getElementById("openSidebarBtn");
  const closeSidebarBtn = document.getElementById("closeSidebarBtn");
  const collapseSidebarBtn = document.getElementById("collapseSidebarBtn");

  const themeToggle = document.getElementById("themeToggle");
  const darkModeSwitch = document.getElementById("darkModeSwitch");

  const notificationBtn = document.getElementById("notificationBtn");
  const notificationDropdown = document.getElementById("notificationDropdown");
  const notificationList = document.getElementById("notificationList");
  const notificationBadge = document.getElementById("notificationBadge");
  const clearNotificationsBtn = document.getElementById("clearNotificationsBtn");

  const profileBtn = document.getElementById("profileBtn");
  const profileDropdown = document.getElementById("profileDropdown");

  const searchInput = document.getElementById("searchInput");
  const searchForm = document.getElementById("searchForm");

  const exportCsvBtn = document.getElementById("exportCsvBtn");
  const ordersTableBody = document.getElementById("ordersTableBody");

  const dashboardContent = document.getElementById("dashboardContent");
  const dashboardSkeleton = document.getElementById("dashboardSkeleton");

  const toastContainer = document.getElementById("toastContainer");

  const statValues = document.querySelectorAll(".stat-card__value");
  const navItems = document.querySelectorAll(".sidebar__item");
  const navLinks = document.querySelectorAll(".sidebar__link");

  const lineChartCanvas = document.getElementById("lineChart");
  const barChartCanvas = document.getElementById("barChart");

  /* =========================================================
     State
     ========================================================= */
  let ordersData = [];
  let notificationsData = [
    {
      id: 1,
      type: "info",
      title: "New user signed up",
      text: "A new user joined your platform a few minutes ago.",
      time: "2m ago"
    },
    {
      id: 2,
      type: "success",
      title: "Payment received",
      text: "Order #1027 was completed successfully.",
      time: "15m ago"
    },
    {
      id: 3,
      type: "warning",
      title: "Low inventory",
      text: "Some dashboard templates are running low in stock.",
      time: "1h ago"
    }
  ];

  /* =========================================================
     Helpers
     ========================================================= */
  const isMobile = () => window.innerWidth <= 992;

  function openSidebar() {
    body.classList.add("sidebar-open");
  }

  function closeSidebar() {
    body.classList.remove("sidebar-open");
  }

  function toggleSidebarCollapse() {
    if (isMobile()) {
      return;
    }

    body.classList.toggle("sidebar-collapsed");

    const collapsed = body.classList.contains("sidebar-collapsed");
    localStorage.setItem("dashboard-sidebar-collapsed", collapsed ? "1" : "0");

    showToast(
      collapsed ? "Sidebar collapsed" : "Sidebar expanded",
      collapsed ? "The sidebar is now in compact mode." : "The sidebar is now in full mode.",
      "info"
    );
  }

  function closeDropdowns(except = null) {
    [notificationDropdown, profileDropdown].forEach((dropdown) => {
      if (!dropdown || dropdown === except) return;
      dropdown.classList.remove("is-open");
      dropdown.setAttribute("aria-hidden", "true");
    });
  }

  function toggleDropdown(dropdown) {
    if (!dropdown) return;
    const isOpen = dropdown.classList.contains("is-open");
    closeDropdowns(dropdown);
    dropdown.classList.toggle("is-open", !isOpen);
    dropdown.setAttribute("aria-hidden", String(isOpen));
  }

  function setTheme(theme) {
    const isLight = theme === "light";
    body.classList.toggle("light-mode", isLight);

    if (themeToggle) {
      themeToggle.innerHTML = isLight
        ? '<i class="fa-solid fa-sun"></i>'
        : '<i class="fa-solid fa-moon"></i>';
    }

    if (darkModeSwitch) {
      darkModeSwitch.checked = !isLight;
    }

    localStorage.setItem("dashboard-theme", theme);
  }

  function toggleTheme() {
    setTheme(body.classList.contains("light-mode") ? "dark" : "light");
    showToast("Theme updated", body.classList.contains("light-mode") ? "Light mode is active." : "Dark mode is active.", "info");
  }

  function showToast(title, message, type = "info", timeout = 3200) {
    if (!toastContainer) return;

    const toast = document.createElement("div");
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <div class="toast__icon">
        <i class="fa-solid ${type === "success" ? "fa-circle-check" : type === "error" ? "fa-circle-xmark" : "fa-circle-info"}"></i>
      </div>
      <div class="toast__content">
        <div class="toast__title">${escapeHtml(title)}</div>
        <div class="toast__message">${escapeHtml(message)}</div>
      </div>
      <button class="toast__close" type="button" aria-label="Close toast">
        <i class="fa-solid fa-xmark"></i>
      </button>
    `;

    const closeBtn = toast.querySelector(".toast__close");
    const removeToast = () => {
      toast.classList.add("is-fade-out");
      setTimeout(() => toast.remove(), 220);
    };

    closeBtn.addEventListener("click", removeToast);
    toastContainer.appendChild(toast);

    if (timeout > 0) {
      setTimeout(removeToast, timeout);
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatCurrency(value) {
    return `$${Number(value).toLocaleString()}`;
  }

  function formatOrderAmount(value) {
    return `$${Number(value).toFixed(2)}`;
  }

  /* =========================================================
     Fake API Data
     ========================================================= */
  async function fetchFakeOrders() {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return [
      {
        id: "#1024",
        customer: "Ahmed Ali",
        product: "Dashboard UI Kit",
        status: "Completed",
        amount: 240,
        date: "2026-06-01"
      },
      {
        id: "#1025",
        customer: "Sara Mohamed",
        product: "Admin Template",
        status: "Pending",
        amount: 180,
        date: "2026-06-02"
      },
      {
        id: "#1026",
        customer: "Omar Hassan",
        product: "Analytics Package",
        status: "Processing",
        amount: 320,
        date: "2026-06-04"
      },
      {
        id: "#1027",
        customer: "Lina Mostafa",
        product: "Glassmorphism Theme",
        status: "Completed",
        amount: 150,
        date: "2026-06-05"
      },
      {
        id: "#1028",
        customer: "Youssef Nabil",
        product: "Dashboard Pro",
        status: "Completed",
        amount: 410,
        date: "2026-06-06"
      },
      {
        id: "#1029",
        customer: "Mona Tarek",
        product: "Data Widgets Pack",
        status: "Pending",
        amount: 95,
        date: "2026-06-08"
      }
    ];
  }

  function getStatusClass(status) {
    const normalized = status.toLowerCase();
    if (normalized === "completed") return "status status--success";
    if (normalized === "pending") return "status status--pending";
    return "status status--warning";
  }

  function renderOrdersTable(orders) {
    if (!ordersTableBody) return;

    ordersTableBody.innerHTML = orders
      .map(
        (order) => `
          <tr data-search="${escapeHtml(
            `${order.id} ${order.customer} ${order.product} ${order.status} ${order.amount}`
          )}">
            <td>${escapeHtml(order.id)}</td>
            <td>${escapeHtml(order.customer)}</td>
            <td>${escapeHtml(order.product)}</td>
            <td><span class="${getStatusClass(order.status)}">${escapeHtml(order.status)}</span></td>
            <td>${formatOrderAmount(order.amount)}</td>
          </tr>
        `
      )
      .join("");
  }

  function filterOrdersTable(query) {
    const value = query.trim().toLowerCase();
    const rows = ordersTableBody ? ordersTableBody.querySelectorAll("tr") : [];
    let visibleCount = 0;

    rows.forEach((row) => {
      const content = row.getAttribute("data-search")?.toLowerCase() || "";
      const match = content.includes(value);
      row.classList.toggle("order-row-hidden", !match);
      if (match) visibleCount += 1;
    });

    if (value && visibleCount === 0) {
      showToast("No matches found", "Try a different order ID, customer name, or product.", "info", 2600);
    }
  }

  function exportOrdersToCSV(orders) {
    if (!orders.length) {
      showToast("Nothing to export", "Orders data is not loaded yet.", "error");
      return;
    }

    const headers = ["Order ID", "Customer", "Product", "Status", "Amount", "Date"];
    const rows = orders.map((order) => [
      order.id,
      order.customer,
      order.product,
      order.status,
      order.amount,
      order.date
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "recent-orders.csv";
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);

    showToast("CSV exported", "Your recent orders file has been downloaded.", "success");
  }

  /* =========================================================
     Notifications UI
     ========================================================= */
  function renderNotifications() {
    if (!notificationList || !notificationBadge) return;

    notificationBadge.textContent = String(notificationsData.length);

    if (!notificationsData.length) {
      notificationList.innerHTML = `
        <div class="notification-item">
          <div class="notification-item__content">
            <div class="notification-item__title">No notifications</div>
            <div class="notification-item__text">You are all caught up.</div>
          </div>
        </div>
      `;
      return;
    }

    notificationList.innerHTML = notificationsData
      .map(
        (note) => `
          <div class="notification-item">
            <div class="notification-item__icon">
              <i class="fa-solid ${note.type === "success" ? "fa-circle-check" : note.type === "warning" ? "fa-triangle-exclamation" : "fa-bell"}"></i>
            </div>
            <div class="notification-item__content">
              <div class="notification-item__title">${escapeHtml(note.title)}</div>
              <div class="notification-item__text">${escapeHtml(note.text)}</div>
              <span class="notification-item__time">${escapeHtml(note.time)}</span>
            </div>
          </div>
        `
      )
      .join("");
  }

  function clearNotifications() {
    notificationsData = [];
    renderNotifications();
    showToast("Notifications cleared", "The notification tray is now empty.", "success");
  }

  /* =========================================================
     Animated Counters
     ========================================================= */
  function animateCounters() {
    statValues.forEach((el) => {
      const target = parseFloat(el.dataset.target || "0");
      const original = el.textContent || "";
      const isPercent = original.includes("%");
      const isMoney = original.includes("$");
      const duration = 1200;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = target * eased;

        if (isMoney) {
          el.textContent = formatCurrency(Math.floor(current));
        } else if (isPercent) {
          el.textContent = `${current.toFixed(1)}%`;
        } else {
          el.textContent = Math.floor(current).toLocaleString();
        }

        if (progress < 1) {
          requestAnimationFrame(tick);
        } else {
          if (isMoney) el.textContent = formatCurrency(target);
          else if (isPercent) el.textContent = `${target.toFixed(1)}%`;
          else el.textContent = Number(target).toLocaleString();
        }
      }

      requestAnimationFrame(tick);
    });
  }

  /* =========================================================
     Chart.js Setup
     ========================================================= */
  function initCharts() {
    if (typeof Chart === "undefined") return;

    Chart.defaults.color = body.classList.contains("light-mode") ? "#334155" : "#9ca3af";
    Chart.defaults.font.family = "Inter, sans-serif";

    if (lineChartCanvas) {
      new Chart(lineChartCanvas, {
        type: "line",
        data: {
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
          datasets: [
            {
              label: "Revenue",
              data: [12000, 18000, 15000, 26000, 31000, 28000, 42000],
              borderColor: "#7c5cff",
              backgroundColor: "rgba(124, 92, 255, 0.2)",
              fill: true,
              tension: 0.4,
              borderWidth: 3,
              pointRadius: 5,
              pointHoverRadius: 7
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: {
              grid: {
                color: body.classList.contains("light-mode") ? "rgba(15, 23, 42, 0.08)" : "rgba(255,255,255,0.05)"
              }
            },
            x: {
              grid: { display: false }
            }
          }
        }
      });
    }

    if (barChartCanvas) {
      new Chart(barChartCanvas, {
        type: "bar",
        data: {
          labels: ["UI Kits", "Themes", "Templates", "Plugins", "Apps"],
          datasets: [
            {
              label: "Sales",
              data: [420, 300, 580, 250, 390],
              backgroundColor: ["#7c5cff", "#4fd1ff", "#22c55e", "#f59e0b", "#ec4899"],
              borderRadius: 12
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: {
              grid: {
                color: body.classList.contains("light-mode") ? "rgba(15, 23, 42, 0.08)" : "rgba(255,255,255,0.05)"
              }
            },
            x: {
              grid: { display: false }
            }
          }
        }
      });
    }
  }

  /* =========================================================
     Loading Skeleton
     ========================================================= */
  function showSkeleton() {
    if (dashboardSkeleton) dashboardSkeleton.classList.add("is-visible");
    if (dashboardContent) dashboardContent.classList.add("is-hidden");
  }

  function hideSkeleton() {
    if (dashboardSkeleton) dashboardSkeleton.classList.remove("is-visible");
    if (dashboardContent) dashboardContent.classList.remove("is-hidden");
  }

  /* =========================================================
     Active Sidebar Links
     ========================================================= */
  function setActiveNav(link) {
    navItems.forEach((item) => item.classList.remove("active"));
    link.parentElement?.classList.add("active");
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setActiveNav(link);
      if (isMobile()) closeSidebar();
    });
  });

  /* =========================================================
     Event Listeners
     ========================================================= */
  if (openSidebarBtn) openSidebarBtn.addEventListener("click", openSidebar);
  if (closeSidebarBtn) closeSidebarBtn.addEventListener("click", closeSidebar);
  if (overlay) overlay.addEventListener("click", closeSidebar);

  if (collapseSidebarBtn) collapseSidebarBtn.addEventListener("click", toggleSidebarCollapse);

  if (themeToggle) themeToggle.addEventListener("click", toggleTheme);
  if (darkModeSwitch) {
    darkModeSwitch.addEventListener("change", () => {
      setTheme(darkModeSwitch.checked ? "dark" : "light");
      showToast("Theme updated", darkModeSwitch.checked ? "Dark mode is active." : "Light mode is active.", "info");
    });
  }

  if (notificationBtn) {
    notificationBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDropdown(notificationDropdown);
      closeDropdowns(notificationDropdown);
    });
  }

  if (profileBtn) {
    profileBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleDropdown(profileDropdown);
      closeDropdowns(profileDropdown);
    });
  }

  if (clearNotificationsBtn) {
    clearNotificationsBtn.addEventListener("click", clearNotifications);
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      filterOrdersTable(e.target.value);
    });

    searchForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      filterOrdersTable(searchInput.value);
    });
  }

  if (exportCsvBtn) {
    exportCsvBtn.addEventListener("click", () => exportOrdersToCSV(ordersData));
  }

  document.addEventListener("click", (e) => {
    const clickedInsideDropdown = e.target.closest(".navbar__notification-wrap, .navbar__profile-wrap");
    const clickedToggleButton = e.target.closest("#notificationBtn, #profileBtn");

    if (!clickedInsideDropdown && !clickedToggleButton) {
      closeDropdowns();
    }
  });

  window.addEventListener("resize", () => {
    if (!isMobile()) body.classList.remove("sidebar-open");
  });

  /* =========================================================
     App Initialization
     ========================================================= */
  (async function initApp() {
    // Theme from storage
    const savedTheme = localStorage.getItem("dashboard-theme") || "dark";
    setTheme(savedTheme);

    // Sidebar collapsed state from storage
    const savedCollapsed = localStorage.getItem("dashboard-sidebar-collapsed") === "1";
    body.classList.toggle("sidebar-collapsed", savedCollapsed);

    // Skeleton while loading data
    showSkeleton();

    try {
      ordersData = await fetchFakeOrders();
      renderOrdersTable(ordersData);
      renderNotifications();
      animateCounters();
      initCharts();

      setTimeout(() => {
        hideSkeleton();
        showToast("Dashboard loaded", "Fake API data has been rendered successfully.", "success");
      }, 350);
    } catch (error) {
      console.error(error);
      hideSkeleton();
      showToast("Load failed", "Could not load dashboard data.", "error");
    }
  })();

  console.log("Admin Dashboard initialized successfully");
});
