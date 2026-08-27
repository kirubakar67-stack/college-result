/**
 * College Result Portal — Main Application Logic
 * KSR College of Engineering
 */

/* ─────────────────────────────────────────────
   STATE
───────────────────────────────────────────── */
let currentStudent = null;
let currentSem = 1;
let barChartInstance = null;
let lineChartInstance = null;
let donutChartInstance = null;
let radarChartInstance = null;

/* ─────────────────────────────────────────────
   SECTION MANAGEMENT
───────────────────────────────────────────── */
function showSection(name) {
  document.getElementById("heroSection").classList.add("hidden");
  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("dashboardSection").classList.add("hidden");

  if (name === "hero") {
    document.getElementById("heroSection").classList.remove("hidden");
    document.getElementById("navActions").innerHTML = `<button class="btn btn-ghost" onclick="showSection('login')">Login</button>`;
  } else if (name === "login") {
    document.getElementById("loginSection").classList.remove("hidden");
    animateLoginSection();
  } else if (name === "dashboard") {
    document.getElementById("dashboardSection").classList.remove("hidden");
    document.getElementById("navActions").innerHTML = `
      <div class="nav-user">
        <span class="nav-avatar">${currentStudent.avatar}</span>
        <span class="nav-username">${currentStudent.name.split(" ")[0]}</span>
      </div>
      <button class="btn btn-ghost btn-sm" onclick="logout()">Logout</button>
    `;
  }
}

function scrollToStats() {
  document.getElementById("statsSection").scrollIntoView({ behavior: "smooth" });
}

/* ─────────────────────────────────────────────
   LOGIN
───────────────────────────────────────────── */
function handleLogin(e) {
  e.preventDefault();
  // Register number is case-sensitive as typed (no transform)
  const roll = document.getElementById("rollNo").value.trim();
  const pass = document.getElementById("password").value.trim();
  const err = document.getElementById("loginError");
  const btn = document.getElementById("loginBtn");
  const spinner = document.getElementById("loginSpinner");
  const btnText = document.getElementById("loginBtnText");

  err.classList.add("hidden");
  btn.disabled = true;
  spinner.classList.remove("hidden");
  btnText.textContent = "Signing in...";

  setTimeout(() => {
    if (STUDENTS[roll] && STUDENTS[roll].password === pass) {
      currentStudent = STUDENTS[roll];
      btn.disabled = false;
      spinner.classList.add("hidden");
      btnText.textContent = "Sign In";
      loadDashboard();
    } else {
      err.classList.remove("hidden");
      err.textContent = "⚠️ Invalid Register Number or Password. Use your register number as both username and password.";
      btn.disabled = false;
      spinner.classList.add("hidden");
      btnText.textContent = "Sign In";
      document.getElementById("rollNo").focus();
    }
  }, 1200);
}

function togglePassword() {
  const inp = document.getElementById("password");
  const btn = document.getElementById("togglePassBtn");
  if (inp.type === "password") {
    inp.type = "text";
    btn.textContent = "🙈";
  } else {
    inp.type = "password";
    btn.textContent = "👁";
  }
}

function logout() {
  currentStudent = null;
  currentSem = 1;
  destroyCharts();
  document.getElementById("loginForm").reset();
  showSection("hero");
}

/* ─────────────────────────────────────────────
   DASHBOARD
───────────────────────────────────────────── */
function loadDashboard() {
  showSection("dashboard");

  const s = currentStudent;

  // Header info — show lateral entry badge if applicable
  document.getElementById("studentAvatar").textContent = s.avatar;
  const lateralBadge = s.lateralEntry
    ? ` <span class="lateral-badge">Lateral Entry</span>`
    : "";
  document.getElementById("studentName").innerHTML = s.name + lateralBadge;
  document.getElementById("studentMeta").textContent =
    `Reg No: ${s.rollNo} | ${s.department} | Batch: ${s.batch} | Rank: ${s.rank || '—'}`;

  // Calculate overall CGPA
  const cgpa = calculateCGPA(s.semesters);
  document.getElementById("overallCGPA").textContent = cgpa.toFixed(2);

  // Summary cards
  const bestSGPA = Math.max(...s.semesters.map(sem => sem.sgpa));
  const allSubjects = s.semesters.flatMap(sem => sem.subjects || []);
  const hasSubjectData = allSubjects.length > 0;

  document.getElementById("scTotalSem").textContent = s.semesters.length;
  document.getElementById("scTotalSubj").textContent = hasSubjectData ? allSubjects.length : "—";
  document.getElementById("scHighestSGPA").textContent = bestSGPA.toFixed(3);
  document.getElementById("scHighestMark").textContent = hasSubjectData
    ? Math.max(...allSubjects.map(sub => sub.internal + sub.external))
    : "—";

  // Show/hide subject-level panels based on data availability
  const resultTableWrap = document.getElementById("resultTableWrap");
  const chartsSection = document.querySelector(".charts-section");
  if (!hasSubjectData) {
    if (resultTableWrap) resultTableWrap.style.display = "none";
    if (chartsSection) chartsSection.style.display = "none";
  } else {
    if (resultTableWrap) resultTableWrap.style.display = "";
    if (chartsSection) chartsSection.style.display = "";
  }

  // Build semester tabs
  buildSemTabs();

  // Show first available semester
  const firstSem = s.semesters[0]?.sem || 1;
  switchSem(firstSem);

  // Build history grid
  buildHistoryGrid();

  // Animate numbers in summary cards
  animateSummaryCards();
}

function calculateCGPA(semesters) {
  if (!semesters.length) return 0;
  const sum = semesters.reduce((acc, sem) => acc + sem.sgpa, 0);
  return sum / semesters.length;
}

function buildSemTabs() {
  const container = document.getElementById("semTabs");
  container.innerHTML = "";
  currentStudent.semesters.forEach(sem => {
    const btn = document.createElement("button");
    btn.className = "sem-tab";
    btn.id = `semTab_${sem.sem}`;
    const gradeLabel = sgpaToGrade(sem.sgpa);
    const gc = GRADE_COLORS[gradeLabel] || { bg: "#6b7280" };
    btn.innerHTML = `<span>Sem ${sem.sem}</span><small>${sem.year || ('Semester ' + sem.sem)}</small><span class="sem-tab-sgpa" style="background:${gc.bg}">${sem.sgpa.toFixed(2)}</span>`;
    btn.onclick = () => switchSem(sem.sem);
    container.appendChild(btn);
  });
}

function switchSem(semNum) {
  currentSem = semNum;

  // Update active tab
  document.querySelectorAll(".sem-tab").forEach(btn => btn.classList.remove("active"));
  const activeTab = document.getElementById(`semTab_${semNum}`);
  if (activeTab) activeTab.classList.add("active");

  const semData = currentStudent.semesters.find(s => s.sem === semNum);
  if (!semData) return;

  // Update table title and SGPA
  const titleEl = document.getElementById("tableTitle");
  const sgpaPillEl = document.getElementById("sgpaPill");
  const barSubtitleEl = document.getElementById("barChartSubtitle");
  if (titleEl) titleEl.textContent = `Semester ${semNum} Results`;
  if (sgpaPillEl) sgpaPillEl.textContent = `SGPA: ${semData.sgpa.toFixed(3)}`;
  if (barSubtitleEl) barSubtitleEl.textContent = `Semester ${semNum}`;

  // Populate table only if subject data exists
  const tbody = document.getElementById("resultTableBody");
  if (tbody) {
    tbody.innerHTML = "";
    (semData.subjects || []).forEach((sub, idx) => {
      const total = sub.internal + sub.external;
      const isPassed = total >= 50 && sub.external >= 30;
      const gc = GRADE_COLORS[sub.grade] || { bg: "#6b7280", text: "#fff" };
      const row = document.createElement("tr");
      row.style.animationDelay = `${idx * 0.05}s`;
      row.className = "table-row-animate";
      row.innerHTML = `
        <td><code class="sub-code">${sub.code}</code></td>
        <td class="sub-name">${sub.name}</td>
        <td class="text-center">${sub.credits}</td>
        <td class="text-center mark-cell">${sub.internal}<span class="mark-max">/30</span></td>
        <td class="text-center mark-cell">${sub.external}<span class="mark-max">/70</span></td>
        <td class="text-center total-mark ${total >= 75 ? 'mark-excellent' : total >= 60 ? 'mark-good' : 'mark-avg'}">${total}</td>
        <td class="text-center"><span class="grade-badge" style="background:${gc.bg};color:${gc.text}">${sub.grade}</span></td>
        <td class="text-center"><span class="status-badge ${isPassed ? 'pass' : 'fail'}">${isPassed ? "✅ Pass" : "❌ Fail"}</span></td>
      `;
      tbody.appendChild(row);
    });
  }

  // Update charts only if subject data exists
  const hasSubjects = (semData.subjects || []).length > 0;
  if (hasSubjects) {
    updateBarChart(semData);
    updateDonutChart();
    updateRadarChart();
  }
  // Line chart (SGPA trend) always shown
  updateLineChart();
}

/* ─────────────────────────────────────────────
   HISTORY GRID
───────────────────────────────────────────── */
function buildHistoryGrid() {
  const grid = document.getElementById("historyGrid");
  grid.innerHTML = "";
  currentStudent.semesters.forEach((sem, idx) => {
    const cgpaUpTo = calculateCGPA(currentStudent.semesters.slice(0, idx + 1));
    const gradeLabel = sgpaToGrade(sem.sgpa);
    const gc = GRADE_COLORS[gradeLabel] || { bg: "#6b7280" };
    const card = document.createElement("div");
    card.className = "history-card";
    card.onclick = () => switchSem(sem.sem);
    card.innerHTML = `
      <div class="hc-top">
        <div class="hc-sem">Semester ${sem.sem}</div>
        <div class="hc-year">${sem.year || ''}</div>
      </div>
      <div class="hc-sgpa" style="color:${gc.bg}">${sem.sgpa.toFixed(3)}<span class="hc-sgpa-label"> SGPA</span></div>
      <div class="hc-subjects"><span class="grade-inline" style="background:${gc.bg};color:#fff;padding:2px 8px;border-radius:20px;font-size:0.75rem">${gradeLabel}</span></div>
      <div class="hc-bar-wrap">
        <div class="hc-bar" style="width:${(sem.sgpa / 10) * 100}%;background:${gc.bg}"></div>
      </div>
      <div class="hc-cgpa-line">CGPA upto this sem: <strong>${cgpaUpTo.toFixed(3)}</strong></div>
    `;
    grid.appendChild(card);
  });
}

/* ─────────────────────────────────────────────
   CHARTS
───────────────────────────────────────────── */
function destroyCharts() {
  [barChartInstance, lineChartInstance, donutChartInstance, radarChartInstance].forEach(c => {
    if (c) c.destroy();
  });
  barChartInstance = lineChartInstance = donutChartInstance = radarChartInstance = null;
}

const CHART_DEFAULTS = {
  color: "#e2e8f0",
  font: { family: "Inter, sans-serif" }
};

function updateBarChart(semData) {
  const ctx = document.getElementById("barChart").getContext("2d");
  if (barChartInstance) barChartInstance.destroy();

  const labels = semData.subjects.map(s => s.name.split(" ").slice(0, 3).join(" "));
  const internals = semData.subjects.map(s => s.internal);
  const externals = semData.subjects.map(s => s.external);

  barChartInstance = new Chart(ctx, {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Internal (Max 30)",
          data: internals,
          backgroundColor: "rgba(99, 102, 241, 0.85)",
          borderColor: "rgba(99, 102, 241, 1)",
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: "External (Max 70)",
          data: externals,
          backgroundColor: "rgba(16, 185, 129, 0.85)",
          borderColor: "rgba(16, 185, 129, 1)",
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false,
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 800, easing: "easeOutQuart" },
      plugins: {
        legend: {
          labels: { color: "#cbd5e1", font: CHART_DEFAULTS.font, padding: 16 }
        },
        tooltip: {
          backgroundColor: "rgba(15, 23, 42, 0.95)",
          titleColor: "#f1f5f9",
          bodyColor: "#94a3b8",
          borderColor: "rgba(99,102,241,0.5)",
          borderWidth: 1,
          padding: 12,
          callbacks: {
            afterLabel: (ctx) => {
              const sub = semData.subjects[ctx.dataIndex];
              return `Total: ${sub.internal + sub.external} | Grade: ${sub.grade}`;
            }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: "#94a3b8", font: { size: 10, family: "Inter" }, maxRotation: 30 },
          grid: { color: "rgba(148,163,184,0.1)" }
        },
        y: {
          ticks: { color: "#94a3b8", font: CHART_DEFAULTS.font },
          grid: { color: "rgba(148,163,184,0.1)" },
          max: 75,
          min: 0
        }
      }
    }
  });
}

function updateLineChart() {
  const ctx = document.getElementById("lineChart").getContext("2d");
  if (lineChartInstance) lineChartInstance.destroy();

  const labels = currentStudent.semesters.map(s => `Sem ${s.sem}`);
  const sgpas = currentStudent.semesters.map(s => s.sgpa);

  lineChartInstance = new Chart(ctx, {
    type: "line",
    data: {
      labels,
      datasets: [{
        label: "SGPA",
        data: sgpas,
        borderColor: "rgba(245, 158, 11, 1)",
        backgroundColor: "rgba(245, 158, 11, 0.15)",
        fill: true,
        tension: 0.4,
        pointBackgroundColor: "rgba(245, 158, 11, 1)",
        pointBorderColor: "#fff",
        pointBorderWidth: 2,
        pointRadius: 7,
        pointHoverRadius: 10,
        borderWidth: 3
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 1000, easing: "easeOutQuart" },
      plugins: {
        legend: {
          labels: { color: "#cbd5e1", font: CHART_DEFAULTS.font }
        },
        tooltip: {
          backgroundColor: "rgba(15, 23, 42, 0.95)",
          titleColor: "#f1f5f9",
          bodyColor: "#94a3b8",
          borderColor: "rgba(245,158,11,0.5)",
          borderWidth: 1,
          padding: 12,
          callbacks: {
            afterLabel: (ctx) => {
              const cgpa = calculateCGPA(currentStudent.semesters.slice(0, ctx.dataIndex + 1));
              return `CGPA up to this sem: ${cgpa.toFixed(2)}`;
            }
          }
        }
      },
      scales: {
        x: {
          ticks: { color: "#94a3b8", font: CHART_DEFAULTS.font },
          grid: { color: "rgba(148,163,184,0.1)" }
        },
        y: {
          ticks: { color: "#94a3b8", font: CHART_DEFAULTS.font },
          grid: { color: "rgba(148,163,184,0.1)" },
          min: 5,
          max: 10
        }
      }
    }
  });
}

function updateDonutChart() {
  const ctx = document.getElementById("donutChart").getContext("2d");
  if (donutChartInstance) donutChartInstance.destroy();

  const allSubs = currentStudent.semesters.flatMap(s => s.subjects);
  const gradeCounts = {};
  allSubs.forEach(sub => {
    gradeCounts[sub.grade] = (gradeCounts[sub.grade] || 0) + 1;
  });

  const labels = Object.keys(gradeCounts);
  const data = Object.values(gradeCounts);
  const colors = labels.map(g => GRADE_COLORS[g]?.bg || "#6b7280");

  donutChartInstance = new Chart(ctx, {
    type: "doughnut",
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: colors,
        borderColor: "rgba(15, 23, 42, 0.8)",
        borderWidth: 3,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 1000, easing: "easeOutQuart" },
      cutout: "65%",
      plugins: {
        legend: {
          position: "right",
          labels: {
            color: "#cbd5e1",
            font: CHART_DEFAULTS.font,
            padding: 12,
            boxWidth: 14,
            boxHeight: 14
          }
        },
        tooltip: {
          backgroundColor: "rgba(15, 23, 42, 0.95)",
          titleColor: "#f1f5f9",
          bodyColor: "#94a3b8",
          borderColor: "rgba(255,255,255,0.1)",
          borderWidth: 1,
          padding: 12,
          callbacks: {
            label: (ctx) => {
              const grade = ctx.label;
              const count = ctx.raw;
              const percent = ((count / allSubs.length) * 100).toFixed(1);
              return ` ${grade}: ${count} subjects (${percent}%)`;
            }
          }
        }
      }
    }
  });
}

function updateRadarChart() {
  const ctx = document.getElementById("radarChart").getContext("2d");
  if (radarChartInstance) radarChartInstance.destroy();

  const labels = currentStudent.semesters.map(s => `Sem ${s.sem}`);
  const totals = currentStudent.semesters.map(s =>
    s.subjects.reduce((sum, sub) => sum + sub.internal + sub.external, 0)
  );
  const maxTotal = Math.max(...totals);

  radarChartInstance = new Chart(ctx, {
    type: "radar",
    data: {
      labels,
      datasets: [{
        label: "Total Marks",
        data: totals,
        backgroundColor: "rgba(139, 92, 246, 0.2)",
        borderColor: "rgba(139, 92, 246, 1)",
        pointBackgroundColor: "rgba(139, 92, 246, 1)",
        pointBorderColor: "#fff",
        pointHoverBackgroundColor: "#fff",
        pointHoverBorderColor: "rgba(139, 92, 246, 1)",
        pointRadius: 6,
        borderWidth: 2
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: { duration: 1000, easing: "easeOutQuart" },
      plugins: {
        legend: {
          labels: { color: "#cbd5e1", font: CHART_DEFAULTS.font }
        },
        tooltip: {
          backgroundColor: "rgba(15, 23, 42, 0.95)",
          titleColor: "#f1f5f9",
          bodyColor: "#94a3b8",
          borderColor: "rgba(139,92,246,0.5)",
          borderWidth: 1,
          padding: 12
        }
      },
      scales: {
        r: {
          ticks: { color: "#94a3b8", backdropColor: "transparent" },
          grid: { color: "rgba(148,163,184,0.2)" },
          pointLabels: { color: "#cbd5e1", font: { size: 12, family: "Inter" } },
          min: 0
        }
      }
    }
  });
}

/* ─────────────────────────────────────────────
   PRINT
───────────────────────────────────────────── */
function printResults() {
  const semData = currentStudent.semesters.find(s => s.sem === currentSem);
  if (!semData) return;

  const printArea = document.getElementById("printArea");
  const s = currentStudent;

  let rows = semData.subjects.map(sub => {
    const total = sub.internal + sub.external;
    const passed = total >= 50 && sub.external >= 30;
    return `
      <tr>
        <td>${sub.code}</td>
        <td>${sub.name}</td>
        <td>${sub.credits}</td>
        <td>${sub.internal}/30</td>
        <td>${sub.external}/70</td>
        <td><strong>${total}/100</strong></td>
        <td>${sub.grade}</td>
        <td>${passed ? "PASS" : "FAIL"}</td>
      </tr>
    `;
  }).join("");

  printArea.innerHTML = `
    <div class="print-wrapper">
      <div class="print-header">
        <div class="print-logo">🎓</div>
        <h1>KSR College of Engineering</h1>
        <p>Academic Result — Semester ${semData.sem} (${semData.year})</p>
      </div>
      <div class="print-student">
        <div><strong>Name:</strong> ${s.name}</div>
        <div><strong>Roll No:</strong> ${s.rollNo}</div>
        <div><strong>Department:</strong> ${s.department}</div>
        <div><strong>Batch:</strong> ${s.batch}</div>
      </div>
      <table class="print-table">
        <thead>
          <tr>
            <th>Code</th><th>Subject</th><th>Credits</th>
            <th>Internal</th><th>External</th><th>Total</th><th>Grade</th><th>Status</th>
          </tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
      <div class="print-footer">
        <div><strong>SGPA:</strong> ${semData.sgpa.toFixed(2)}</div>
        <div><strong>CGPA:</strong> ${calculateCGPA(s.semesters).toFixed(2)}</div>
        <p style="margin-top:1rem;font-size:0.85rem;color:#666;">
          This is a digitally generated result statement. — KSR Result Portal
        </p>
      </div>
    </div>
  `;
  window.print();
}

/* ─────────────────────────────────────────────
   ANIMATIONS
───────────────────────────────────────────── */
function animateLoginSection() {
  setTimeout(() => {
    document.querySelector(".login-card")?.classList.add("animate-in");
  }, 50);
}

function animateSummaryCards() {
  document.querySelectorAll(".summary-card").forEach((card, i) => {
    card.style.opacity = 0;
    card.style.transform = "translateY(20px)";
    setTimeout(() => {
      card.style.transition = "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
      card.style.opacity = 1;
      card.style.transform = "translateY(0)";
    }, i * 80);
  });
}

// Counter animation for hero stats
function animateCounters() {
  const counters = document.querySelectorAll(".stat-num");
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute("data-target"));
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      counter.textContent = current;
    }, 20);
  });
}

// Intersection Observer for hero stats
const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

/* ─────────────────────────────────────────────
   INIT
───────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  const statsEl = document.getElementById("statsSection");
  if (statsEl) statsObserver.observe(statsEl);

  // Add subtle parallax to hero orbs
  document.addEventListener("mousemove", (e) => {
    const orbs = document.querySelectorAll(".hero-orb");
    const xRatio = (e.clientX / window.innerWidth - 0.5) * 20;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 20;
    orbs.forEach((orb, i) => {
      const factor = (i + 1) * 0.4;
      orb.style.transform = `translate(${xRatio * factor}px, ${yRatio * factor}px)`;
    });
  });
});
