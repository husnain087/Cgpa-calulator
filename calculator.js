// CGPA Calculator Logic

// University Grading Scales
const gradingScales = {
  penn: {
    'A': 4.0,
    'A-': 3.67,
    'B+': 3.33,
    'B': 3.0,
    'B-': 2.67,
    'C+': 2.33,
    'C': 2.0,
    'C-': 1.67,
    'D': 1.0,
    'F': 0.0
  },
  calpoly: {
    'A': 4.0,
    'A-': 3.7,
    'B+': 3.3,
    'B': 3.0,
    'B-': 2.7,
    'C+': 2.3,
    'C': 2.0,
    'D': 1.0,
    'F': 0.0
  }
};

let courseCount = 0;

document.addEventListener('DOMContentLoaded', function() {
  const addBtn = document.getElementById('addCourse');
  const form = document.getElementById('cgpaForm');
  const resultsModal = document.getElementById('resultsModal');
  const newCalcBtn = document.getElementById('newCalc');

  // Add course row
  addBtn.addEventListener('click', addCourseRow);

  // Form submit
  form.addEventListener('submit', calculateCGPA);

  // New calculation
  newCalcBtn.addEventListener('click', resetForm);

  function addCourseRow() {
    courseCount++;
    const coursesList = document.getElementById('courses-list');
    const courseDiv = document.createElement('div');
    courseDiv.className = 'course-row';
    courseDiv.id = `course-${courseCount}`;
    
    courseDiv.innerHTML = `
      <div class="form-row">
        <div class="form-group small">
          <label>Course Name</label>
          <input type="text" name="courseName" placeholder="e.g. Calculus I" required>
        </div>
        <div class="form-group small">
          <label>Credits</label>
          <input type="number" name="credits" min="0.5" max="5" step="0.5" required>
        </div>
        <div class="form-group small">
          <label>Grade</label>
          <select name="grade" required>
            <option value="">Select Grade</option>
          </select>
        </div>
        <button type="button" class="remove-btn" onclick="removeCourse('course-${courseCount}')">×</button>
      </div>
    `;
    
    coursesList.appendChild(courseDiv);
    updateGradeOptions();
  }

  function updateGradeOptions() {
    const university = document.getElementById('university').value;
    const selects = document.querySelectorAll('select[name="grade"]');
    
    selects.forEach(select => {
      select.innerHTML = '<option value="">Select Grade</option>';
      if (university && gradingScales[university]) {
        Object.keys(gradingScales[university]).forEach(grade => {
          const option = document.createElement('option');
          option.value = grade;
          option.textContent = grade;
          select.appendChild(option);
        });
      }
    });
  }

  document.getElementById('university').addEventListener('change', updateGradeOptions);

  window.removeCourse = function(courseId) {
    const courseDiv = document.getElementById(courseId);
    courseDiv.remove();
  };

  function calculateCGPA(e) {
    e.preventDefault();
    
    const university = document.getElementById('university').value;
    const prevCgpa = parseFloat(document.getElementById('prevCgpa').value) || 0;
    const prevCredits = parseFloat(document.getElementById('prevCredits').value) || 0;
    
    const courseRows = document.querySelectorAll('.course-row');
    let totalCredits = 0;
    let totalQp = 0;
    
    courseRows.forEach(row => {
      const name = row.querySelector('input[name="courseName"]').value;
      const credits = parseFloat(row.querySelector('input[name="credits"]').value);
      const grade = row.querySelector('select[name="grade"]').value;
      
      if (name && credits && grade && gradingScales[university]) {
        const gp = gradingScales[university][grade];
        const qp = gp * credits;
        totalCredits += credits;
        totalQp += qp;
      }
    });
    
    const semCgpa = totalCredits > 0 ? (totalQp / totalCredits).toFixed(2) : 0;
    const cumQp = prevCgpa * prevCredits + totalQp;
    const cumCredits = prevCredits + totalCredits;
    const cumCgpa = cumCredits > 0 ? (cumQp / cumCredits).toFixed(2) : semCgpa;
    
    // Show results
    document.getElementById('totalCredits').textContent = totalCredits.toFixed(1);
    document.getElementById('totalQp').textContent = totalQp.toFixed(2);
    document.getElementById('semCgpa').textContent = semCgpa;
    document.getElementById('cumCgpa').textContent = cumCgpa;
    
    resultsModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function resetForm() {
    form.reset();
    document.getElementById('courses-list').innerHTML = '';
    courseCount = 0;
    addCourseRow(); // Add one default course
    resultsModal.classList.add('hidden');
    document.body.style.overflow = '';
    updateGradeOptions();
  }

  // Add first course row on load
  addCourseRow();
});

// Close modal on outside click
document.addEventListener('click', function(e) {
  const modal = document.getElementById('resultsModal');
  if (e.target === modal) {
    modal.classList.add('hidden');
    document.body.style.overflow = '';
  }
});

