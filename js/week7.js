// NR Attendance Week 7 — DOM & Events
// ใช้ Event Listener กับการทำงานจริงของระบบเช็กชื่อ
document.addEventListener('DOMContentLoaded', () => {
  // เปลี่ยนหน้าระบบจากเมนูหลักและเมนูบนมือถือ
  document.addEventListener('click', (event) => {
    const pageButton = event.target.closest('[data-page]');
    if (pageButton) {
      event.preventDefault();
      if (typeof showPage === 'function') {
        showPage(pageButton.dataset.page, pageButton);
      }
      return;
    }

    const actionButton = event.target.closest('[data-action]');
    if (!actionButton) return;

    const action = actionButton.dataset.action;
    if (action === 'generate-report') generateReport();
    if (action === 'export-csv') exportCSV();
    if (action === 'backup-json') backupJSON();
    if (action === 'open-restore') document.getElementById('restoreFile')?.click();
    if (action === 'delete-student') {
      const studentId = actionButton.dataset.studentId;
      if (studentId) deleteStudent(studentId);
    }
  });

  // ค้นหาข้อมูลโดยไม่ต้องกดปุ่ม
  document.getElementById('studentSearch')?.addEventListener('input', renderStudents);
  document.getElementById('attendanceSearch')?.addEventListener('input', renderAttendance);

  // เปลี่ยนวันที่แล้วปรับข้อมูลบนหน้าจอ
  document.getElementById('dashboardDate')?.addEventListener('change', renderAll);
  document.getElementById('attendanceDate')?.addEventListener('change', renderAttendance);

  // รับการเปลี่ยนสถานะจากรายการที่สร้างขึ้นแบบ Dynamic
  document.getElementById('attendanceTable')?.addEventListener('change', (event) => {
    const select = event.target.closest('select[data-student-id]');
    if (select) setStatus(select.dataset.studentId, select.value);
  });

  // เลือกไฟล์สำรองเพื่อกู้คืนข้อมูล
  document.getElementById('restoreFile')?.addEventListener('change', restoreJSON);
});
