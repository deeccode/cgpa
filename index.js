// @ts-nocheck
  const gradePoints = { A: 5.0, B: 4.0, C: 3.0, D: 2.0, E: 1.0, F: 0.0 };
  let courses = [];
  let idCounter = 0;

  function addCourse() {
    const name = document.getElementById('courseName').value.trim();
    const grade = document.getElementById('gradeSelect').value;
    const credit = parseInt(document.getElementById('creditUnit').value);

    if (!name) { showToast('Please enter a course name.'); return; }
    if (!credit || credit < 1) { showToast('Credit unit must be at least 1.'); return; }

    courses.push({ id: ++idCounter, name, grade, credit });
    document.getElementById('courseName').value = '';
    document.getElementById('creditUnit').value = 3;

    renderTable();
    calculateCGPA();
    showToast('Course added ✓');
  }

  function removeCourse(id) {
    courses = courses.filter(c => c.id !== id);
    renderTable();
    calculateCGPA();
  }

  function clearAll() {
    if (courses.length === 0) return;
    courses = [];
    renderTable();
    calculateCGPA();
    showToast('All courses cleared.');
  }

  function renderTable() {
    const tbody = document.getElementById('courseTable');
    const count = document.getElementById('courseCount');
    count.textContent = courses.length + (courses.length === 1 ? ' course' : ' courses');

    if (courses.length === 0) {
      tbody.innerHTML = `<tr id="emptyRow"><td colspan="6"><div class="empty-state"><span class="empty-icon">📚</span><p>No courses added yet. Start by adding a course above.</p></div></td></tr>`;
      return;
    }

    tbody.innerHTML = courses.map((c, i) => {
      const pts = (gradePoints[c.grade] * c.credit).toFixed(1);
      return `
        <tr class="row-new">
          <td style="color:var(--muted);font-size:12px;">${i + 1}</td>
          <td style="font-weight:500;">${escHtml(c.name)}</td>
          <td><span class="grade-badge grade-${c.grade}">${c.grade}</span></td>
          <td>${c.credit}</td>
          <td style="font-weight:600;">${pts}</td>
          <td><button class="btn btn-danger" onclick="removeCourse(${c.id})" title="Remove">✕</button></td>
        </tr>`;
    }).join('');
  }

  function calculateCGPA() {
    if (courses.length === 0) {
      document.getElementById('totalCredits').textContent = '0';
      document.getElementById('totalPoints').textContent = '0.0';
      document.getElementById('cgpaValue').textContent = '—';
      document.getElementById('classification').textContent = '';
      return;
    }

    const totalCredits = courses.reduce((s, c) => s + c.credit, 0);
    const totalPoints  = courses.reduce((s, c) => s + gradePoints[c.grade] * c.credit, 0);
    const cgpa = totalPoints / totalCredits;

    document.getElementById('totalCredits').textContent = totalCredits;
    document.getElementById('totalPoints').textContent = totalPoints.toFixed(1);
    document.getElementById('cgpaValue').textContent = cgpa.toFixed(2);

    const classEl = document.getElementById('classification');
    if (cgpa >= 4.50)      { classEl.textContent = '🏅 First Class'; classEl.className = 'classification class-first'; }
    else if (cgpa >= 3.50) { classEl.textContent = '⭐ Second Class Upper'; classEl.className = 'classification class-second-upper'; }
    else if (cgpa >= 2.40) { classEl.textContent = '✦ Second Class Lower'; classEl.className = 'classification class-second-lower'; }
    else if (cgpa >= 1.50) { classEl.textContent = '◇ Third Class'; classEl.className = 'classification class-third'; }
    else if (cgpa >= 1.00) { classEl.textContent = '— Pass'; classEl.className = 'classification class-pass'; }
    else                   { classEl.textContent = '✕ Fail'; classEl.className = 'classification class-fail'; }
  }

  function escHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2400);
  }

  // Allow Enter key to add course
  document.getElementById('courseName').addEventListener('keydown', e => {
    if (e.key === 'Enter') addCourse();
  });
  document.getElementById('creditUnit').addEventListener('keydown', e => {
    if (e.key === 'Enter') addCourse();
  });