const dateInput = document.getElementById('booking-date');
const slotsContainer = document.getElementById('time-slots');
const infoText = document.getElementById('selected-info');

// ตั้งค่าวันที่จองขั้นต่ำเป็น "วันนี้"
dateInput.min = new Date().toISOString().split("T")[0];

const times = ["10:00", "11:30", "13:00", "14:30", "16:00", "17:30"];
const bookedTimes = ["13:00"]; // ตัวอย่างข้อมูลว่าเวลานี้เต็มแล้ว

function renderSlots() {
  slotsContainer.innerHTML = '';
  
  times.forEach(time => {
    const btn = document.createElement('button');
    btn.className = 'slot-btn';
    btn.innerText = time;
    
    // ถ้าเวลาเต็มแล้ว ให้กดไม่ได้
    if (bookedTimes.includes(time)) {
      btn.disabled = true;
      btn.innerText += " (เต็ม)";
    }

    btn.onclick = () => {
      document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      infoText.innerText = `คุณเลือกจองวันที่ ${dateInput.value} เวลา ${time}`;
    };
    
    slotsContainer.appendChild(btn);
  });
}

dateInput.addEventListener('change', renderSlots);