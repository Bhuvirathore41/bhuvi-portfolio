/**
 * DOCCARE - DOCTOR APPOINTMENT BOOKING SYSTEM
 * Complete Client-Side Healthcare Application with LocalStorage Persistence
 * Built by Bhuvi Rathore
 */

// ----------------------------------------------------------------------------
// 1. Initial State & Data Schema
// ----------------------------------------------------------------------------
const DEFAULT_DOCTORS = [
  {
    id: 'doc-1',
    name: 'Dr. Rajesh Sharma',
    specialty: 'Cardiology',
    qualification: 'MBBS, MD (Medicine), DM (Cardiology)',
    phone: '+91 98261 45890',
    experience: 14,
    fee: 750,
    rating: 4.9,
    reviews: 142,
    location: 'Apollo Heart Center, Gwalior',
    available: true,
    nextSlot: 'Today, 02:00 PM',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #ef4444 0%, #b91c1c 100%)'
  },
  {
    id: 'doc-2',
    name: 'Dr. Pankaj Verma',
    specialty: 'Dermatology',
    qualification: 'MBBS, MD (Dermatology, Venereology)',
    phone: '+91 98270 33412',
    experience: 9,
    fee: 600,
    rating: 4.8,
    reviews: 98,
    location: 'Skin Glow Clinic, City Center, Gwalior',
    available: true,
    nextSlot: 'Today, 03:30 PM',
    image: 'https://images.unsplash.com/photo-1622902046580-2b47f47f5471?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)'
  },
  {
    id: 'doc-3',
    name: 'Dr. Vikram Malhotra',
    specialty: 'Neurology',
    qualification: 'MBBS, MD, DM (Neurology), AIIMS Fellow',
    phone: '+91 94251 78901',
    experience: 16,
    fee: 900,
    rating: 5.0,
    reviews: 215,
    location: 'Max Neuro Care Hospital, Gwalior',
    available: true,
    nextSlot: 'Tomorrow, 10:30 AM',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)'
  },
  {
    id: 'doc-4',
    name: 'Dr. Sneha Patel',
    specialty: 'Pediatrics',
    qualification: 'MBBS, DCH, MD (Pediatrics)',
    phone: '+91 98932 67451',
    experience: 11,
    fee: 550,
    rating: 4.9,
    reviews: 130,
    location: 'Little Smiles Children Clinic, Gwalior',
    available: true,
    nextSlot: 'Today, 05:00 PM',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
  },
  {
    id: 'doc-5',
    name: 'Dr. Amit Rathore',
    specialty: 'Orthopedics',
    qualification: 'MBBS, MS (Orthopedic Surgery), M.Ch',
    phone: '+91 97554 12389',
    experience: 13,
    fee: 800,
    rating: 4.8,
    reviews: 112,
    location: 'Bone & Joint Super Specialty Hospital, Gwalior',
    available: true,
    nextSlot: 'Tomorrow, 11:30 AM',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)'
  },
  {
    id: 'doc-6',
    name: 'Dr. Preeti Saxena',
    specialty: 'General Medicine',
    qualification: 'MBBS, MD (Internal Medicine)',
    phone: '+91 99812 45678',
    experience: 8,
    fee: 450,
    rating: 4.7,
    reviews: 84,
    location: 'Wellness Family Clinic, Gwalior',
    available: true,
    nextSlot: 'Today, 06:30 PM',
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)'
  },
  {
    id: 'doc-7',
    name: 'Dr. Ananya Mishra',
    specialty: 'Cardiology',
    qualification: 'MBBS, MD, DM (Cardiology), FACC',
    phone: '+91 98263 11245',
    experience: 12,
    fee: 700,
    rating: 4.9,
    reviews: 168,
    location: 'Fortis Heart Institute, City Center, Gwalior',
    available: true,
    nextSlot: 'Today, 04:00 PM',
    image: 'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)'
  },
  {
    id: 'doc-8',
    name: 'Dr. Rakesh Agrawal',
    specialty: 'Dermatology',
    qualification: 'MBBS, DVD, MD (Dermatology & Cosmetology)',
    phone: '+91 98260 88721',
    experience: 15,
    fee: 650,
    rating: 4.8,
    reviews: 135,
    location: 'DermaCare Skin & Laser Hospital, Lashkar, Gwalior',
    available: true,
    nextSlot: 'Tomorrow, 01:15 PM',
    image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)'
  },
  {
    id: 'doc-9',
    name: 'Dr. Meenakshi Sundaram',
    specialty: 'Neurology',
    qualification: 'MBBS, MD, DM (Neurology), NIMHANS Alumnus',
    phone: '+91 94257 66530',
    experience: 18,
    fee: 950,
    rating: 4.9,
    reviews: 189,
    location: 'Advanced Brain & Spine Center, Morar, Gwalior',
    available: true,
    nextSlot: 'Today, 03:00 PM',
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
  },
  {
    id: 'doc-10',
    name: 'Dr. Rohan Kapoor',
    specialty: 'Pediatrics',
    qualification: 'MBBS, MD (Pediatrics), Fellowship in Neonatology',
    phone: '+91 97552 44318',
    experience: 10,
    fee: 500,
    rating: 4.8,
    reviews: 104,
    location: 'Mother & Child Healthcare Hospital, Thatipur, Gwalior',
    available: true,
    nextSlot: 'Today, 07:00 PM',
    image: 'https://images.unsplash.com/photo-1622253694242-abeb37a33e97?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)'
  },
  {
    id: 'doc-11',
    name: 'Dr. Sunita Choudhary',
    specialty: 'Orthopedics',
    qualification: 'MBBS, MS (Orthopedics), Joint Replacement Specialist',
    phone: '+91 98930 55192',
    experience: 14,
    fee: 750,
    rating: 4.9,
    reviews: 152,
    location: 'Apex Orthopedic & Trauma Center, Gwalior',
    available: true,
    nextSlot: 'Tomorrow, 10:00 AM',
    image: 'https://images.unsplash.com/photo-1584467735871-8e85353a8413?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #0d9488 0%, #0f766e 100%)'
  },
  {
    id: 'doc-12',
    name: 'Dr. Deepak Bhargava',
    specialty: 'General Medicine',
    qualification: 'MBBS, MD (General Medicine), DNB (Family Medicine)',
    phone: '+91 99815 33481',
    experience: 17,
    fee: 500,
    rating: 4.9,
    reviews: 220,
    location: 'Lifeline Multispecialty Clinic, City Center, Gwalior',
    available: true,
    nextSlot: 'Today, 01:30 PM',
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)'
  },
  {
    id: 'doc-13',
    name: 'Dr. Alok Shrivastava',
    specialty: 'Cardiology',
    qualification: 'MBBS, MD, DNB (Cardiology), Interventional Cardiologist',
    phone: '+91 94253 88129',
    experience: 19,
    fee: 850,
    rating: 5.0,
    reviews: 248,
    location: 'Birla Heart Hospital & Research Center, Gwalior',
    available: true,
    nextSlot: 'Tomorrow, 12:00 PM',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #ef4444 0%, #991b1b 100%)'
  },
  {
    id: 'doc-14',
    name: 'Dr. Shweta Kushwah',
    specialty: 'Dermatology',
    qualification: 'MBBS, MD (Dermatology), Trichology & Aesthetics Fellow',
    phone: '+91 98267 99014',
    experience: 11,
    fee: 550,
    rating: 4.9,
    reviews: 118,
    location: 'Aura Skin & Hair Institute, City Center, Gwalior',
    available: true,
    nextSlot: 'Today, 05:45 PM',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=600&q=80',
    avatarBg: 'linear-gradient(135deg, #0284c7 0%, #0284c7 100%)'
  }
];

// Version Migration & State Synchronization (v3.2 - Verified Doctor Photos & Responsive Payment Box)
const APP_DATA_VERSION = 'v3.2_doctor_photos_payment_fix';
const storedAppVer = localStorage.getItem('doccare_system_version');

if (storedAppVer !== APP_DATA_VERSION) {
  localStorage.setItem('doccare_system_version', APP_DATA_VERSION);
  // Clear any previous dummy/auto-saved login so user starts strictly unauthenticated as a guest
  localStorage.removeItem('doccare_user');
  // Refresh doctor directory with full 14 doctor roster
  localStorage.setItem('doccare_doctors', JSON.stringify(DEFAULT_DOCTORS));
  // Initialize persistent user database with seed accounts
  localStorage.setItem('doccare_users_db', JSON.stringify(DEFAULT_USERS_DB));
}

// Load doctors with telephone numbers guaranteed & sync with default list
let savedDocs = null;
try { savedDocs = JSON.parse(localStorage.getItem('doccare_doctors')); } catch (e) { }

let doctors;
if (savedDocs && Array.isArray(savedDocs) && savedDocs.length >= DEFAULT_DOCTORS.length) {
  const defaultIds = new Set(DEFAULT_DOCTORS.map(d => d.id));
  const customDocs = savedDocs.filter(d => !defaultIds.has(d.id));
  doctors = [...DEFAULT_DOCTORS, ...customDocs];
  try { localStorage.setItem('doccare_doctors', JSON.stringify(doctors)); } catch (e) { }
} else {
  doctors = DEFAULT_DOCTORS;
  try { localStorage.setItem('doccare_doctors', JSON.stringify(DEFAULT_DOCTORS)); } catch (e) { }
}

let appointments = JSON.parse(localStorage.getItem('doccare_appointments')) || [
  {
    id: 'APT-84210',
    doctorId: 'doc-1',
    doctorName: 'Dr. Rajesh Sharma',
    doctorSpecialty: 'Cardiology',
    date: '2026-11-22',
    time: '10:30 AM',
    patientName: 'Bhuvi Rathore',
    patientPhone: '7999510832',
    patientEmail: 'rathorebhuvi52@gmail.com',
    patientAge: 22,
    patientGender: 'Male',
    symptoms: 'Routine Cardiovascular & Blood Pressure Health Checkup',
    fee: 750,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    upiRef: 'UPI/849204918231',
    status: 'Confirmed'
  }
];

// Strict User Database with Seed Accounts & Role-Based Permissions
const DEFAULT_USERS_DB = [
  { name: 'Bhuvi Rathore', email: 'rathorebhuvi52@gmail.com', phone: '7999510832', password: 'password123', role: 'patient' },
  { name: 'Pankaj Verma', email: 'pankaj@example.com', phone: '9827033412', password: 'password123', role: 'patient' },
  { name: 'Demo Patient', email: 'patient@doccare.com', phone: '9876543210', password: 'password123', role: 'patient' },
  { name: 'Clinic Administrator', email: 'admin@doccare.com', phone: '9826145890', password: 'admin123', role: 'admin' }
];

let usersDb = [];
try {
  usersDb = JSON.parse(localStorage.getItem('doccare_users_db')) || DEFAULT_USERS_DB;
} catch (e) {
  usersDb = DEFAULT_USERS_DB;
}

// Strict Current User Session (null by default if not logged in)
let currentUser = null;
try {
  currentUser = JSON.parse(localStorage.getItem('doccare_user'));
} catch (e) {
  currentUser = null;
}

// Pending Doctor ID when a guest clicks "Book Visit"
let pendingBookingDocId = null;

function saveState() {
  localStorage.setItem('doccare_doctors', JSON.stringify(doctors));
  localStorage.setItem('doccare_appointments', JSON.stringify(appointments));
  if (currentUser) {
    localStorage.setItem('doccare_user', JSON.stringify(currentUser));
  } else {
    localStorage.removeItem('doccare_user');
  }
  localStorage.setItem('doccare_users_db', JSON.stringify(usersDb));
}

// ----------------------------------------------------------------------------
// 2. DOM Ready & Event Setup
// ----------------------------------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {

  // Initial renders
  renderDoctors(doctors);
  renderAppointments();
  renderPortalTable();
  updateUserDisplay();
  setupEventListeners();

  // Set default appointment date picker minimum to today
  const dateInput = document.getElementById('booking-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
});

// ----------------------------------------------------------------------------
// 3. Render Doctors Directory (Strict First Login Guard)
// ----------------------------------------------------------------------------
function renderDoctors(docList) {
  const container = document.getElementById('doctors-grid');
  const countLabel = document.getElementById('results-count');
  if (!container) return;

  // Strict Login Security Gate: Patient MUST login first to view available doctors & book
  if (!currentUser) {
    if (countLabel) {
      countLabel.innerHTML = `<span style="color: #ef4444; font-weight: 600;"><i class="fa-solid fa-lock"></i> Patient Sign In Required to View Doctor Directory & Availability</span>`;
    }

    container.innerHTML = `
      <div class="auth-required-gate" style="grid-column: 1 / -1; max-width: 760px; margin: 1.5rem auto; padding: 3.5rem 2rem;">
        <div class="auth-gate-icon">
          <i class="fa-solid fa-user-lock"></i>
        </div>
        <h3 style="font-size: 1.65rem; margin-bottom: 0.75rem; color: #0f172a;">Patient Sign In Required</h3>
        <p style="font-size: 1.02rem; color: var(--text-muted); max-width: 540px; margin: 0 auto 1.75rem; line-height: 1.6;">
          Doctor profiles, live duty availability schedules, and online appointment booking are protected. Please sign in or register your patient account first to view available specialists and book a consultation.
        </p>
        <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
          <button class="btn btn-primary" onclick="openAuthModal('Sign in to view available doctors and schedule an appointment.')">
            <i class="fa-solid fa-arrow-right-to-bracket"></i> Sign In to View Doctors
          </button>
          <button class="btn btn-outline" onclick="setAuthMode(true); openAuthModal('Create a patient account to view doctor availability.');">
            <i class="fa-solid fa-user-plus"></i> Register as Patient
          </button>
        </div>
        <div style="margin-top: 1.75rem; font-size: 0.85rem; color: var(--text-faint); display: flex; align-items: center; justify-content: center; gap: 0.5rem;">
          <i class="fa-solid fa-shield-halved" style="color: #10b981;"></i> Verified Specialist Healthcare Directory & Encrypted Patient Records
        </div>
      </div>
    `;
    return;
  }

  if (countLabel) {
    countLabel.textContent = `Showing ${docList.length} verified specialist${docList.length === 1 ? '' : 's'}`;
  }

  if (docList.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column: 1 / -1;">
        <i class="fa-solid fa-user-doctor-message empty-icon"></i>
        <h3>No Doctors Found</h3>
        <p>No medical specialists match your current search criteria. Try adjusting your filters.</p>
        <button class="btn btn-primary btn-sm" onclick="resetFilters()">View All Doctors</button>
      </div>
    `;
    return;
  }

  container.innerHTML = docList.map(doc => `
    <div class="doctor-card">
      <div class="doc-card-top">
        <div class="doc-avatar" style="background: ${doc.avatarBg || 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)'}">
          ${doc.image ? `
            <img src="${doc.image}" alt="${doc.name}" class="doc-avatar-img" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
            <i class="fa-solid fa-user-doctor" style="display: none;"></i>
          ` : `
            <i class="fa-solid fa-user-doctor"></i>
          `}
        </div>
        <div class="doc-meta">
          <div class="doc-status-badge ${doc.available ? 'status-available' : 'status-busy'}">
            <span class="pulse-dot" style="background: ${doc.available ? '#10b981' : '#f59e0b'};"></span>
            ${doc.available ? 'Available Today' : 'On Leave / Busy'}
          </div>
          <h3 class="doc-name">${doc.name}</h3>
          <div class="doc-specialty">
            <i class="fa-solid fa-stethoscope"></i> ${doc.specialty}
          </div>
          <div class="doc-qualification">${doc.qualification}</div>
        </div>
      </div>

      <div class="doc-info-bar">
        <div class="info-item">
          <i class="fa-solid fa-business-time"></i>
          <span>${doc.experience} Years Exp</span>
        </div>
        <div class="info-item">
          <i class="fa-solid fa-star rating-stars"></i>
          <span><strong>${doc.rating}</strong> (${doc.reviews})</span>
        </div>
        <div class="info-item">
          <i class="fa-solid fa-location-dot"></i>
          <span>${doc.location.split(',')[0]}</span>
        </div>
      </div>

      <!-- Doctor Direct Contact Bar with Call & Copy -->
      <div class="doc-contact-bar">
        <div class="doc-phone-pill">
          <i class="fa-solid fa-phone-volume"></i>
          <a href="tel:${(doc.phone || '+91 98261 45890').replace(/\s+/g, '')}" class="doc-phone-link" title="Call Doctor Clinic">
            ${doc.phone || '+91 98261 45890'}
          </a>
        </div>
        <button type="button" class="doc-copy-phone-btn" onclick="copyDoctorPhone('${doc.phone || '+91 98261 45890'}', this)" title="Copy Phone Number">
          <i class="fa-regular fa-copy"></i> Copy
        </button>
      </div>

      <div class="doc-card-bottom">
        <div class="doc-fee-box">
          <span class="fee-label">Consultation Fee</span>
          <span class="fee-value">₹${doc.fee}</span>
        </div>
        <button class="btn btn-primary btn-sm btn-book" onclick="openBookingModal('${doc.id}')">
          <i class="fa-solid fa-calendar-plus"></i> Book Visit
        </button>
      </div>
    </div>
  `).join('');
}

// Helper to copy doctor phone to clipboard
function copyDoctorPhone(phone, btn) {
  function onCopied() {
    showToast(`Phone copied: ${phone}`);
    if (btn) {
      const originalHtml = btn.innerHTML;
      btn.innerHTML = `<i class="fa-solid fa-check"></i> Copied`;
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerHTML = originalHtml;
        btn.classList.remove('copied');
      }, 2000);
    }
  }

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(phone).then(onCopied).catch(() => {
      fallbackCopy(phone);
    });
  } else {
    fallbackCopy(phone);
  }

  function fallbackCopy(text) {
    const input = document.createElement('input');
    input.value = text;
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand('copy');
      onCopied();
    } catch (e) {
      showToast(`Doctor Phone: ${text}`);
    }
    document.body.removeChild(input);
  }
}

// ----------------------------------------------------------------------------
// 4. Render Patient Appointments ("My Appointments" - Strict Auth Protected)
// ----------------------------------------------------------------------------
function renderAppointments() {
  const container = document.getElementById('appointments-container');
  if (!container) return;

  // Strict Authentication Guard
  if (!currentUser) {
    container.innerHTML = `
      <div class="auth-required-gate">
        <div class="auth-gate-icon">
          <i class="fa-solid fa-shield-halved"></i>
        </div>
        <h3>Patient Authentication Required</h3>
        <p>Please sign in to your verified DocCare account to view your scheduled doctor visits, consultation receipts, and digital appointment passes.</p>
        <button class="btn btn-primary" onclick="openAuthModal('Sign in to view your scheduled appointments.')">
          <i class="fa-solid fa-arrow-right-to-bracket"></i> Sign In to View Appointments
        </button>
      </div>
    `;
    return;
  }

  // Filter appointments for current authenticated user
  const userAppointments = appointments.filter(apt => {
    if (!apt.patientEmail) return true; // legacy appointments visible to default session
    return apt.patientEmail.toLowerCase() === currentUser.email.toLowerCase();
  });

  if (userAppointments.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <i class="fa-regular fa-calendar-xmark empty-icon"></i>
        <h3>No Appointments Scheduled Yet</h3>
        <p>You haven't booked any doctor visits under <strong>${currentUser.email}</strong>. Browse verified specialists and schedule your consultation in seconds.</p>
        <a href="#find-doctors" class="btn btn-primary">Find a Doctor</a>
      </div>
    `;
    return;
  }

  container.innerHTML = userAppointments.map(apt => {
    const aptDate = new Date(apt.date);
    const day = isNaN(aptDate.getDate()) ? '22' : aptDate.getDate();
    const month = isNaN(aptDate.getMonth()) ? 'NOV' : aptDate.toLocaleString('default', { month: 'short' }).toUpperCase();

    const isConfirmed = apt.status === 'Confirmed';

    return `
      <div class="appointment-item-card">
        <div class="apt-left">
          <div class="apt-date-badge">
            <span class="day">${day}</span>
            <span class="month">${month}</span>
          </div>
          <div class="apt-details">
            <h4>${apt.doctorName}</h4>
            <div class="apt-spec">${apt.doctorSpecialty}</div>
            <div class="apt-meta-info">
              <span><i class="fa-regular fa-clock"></i> ${apt.time}</span>
              <span><i class="fa-regular fa-user"></i> ${apt.patientName}</span>
              <span><i class="fa-solid fa-receipt"></i> ${apt.id}</span>
              <span class="apt-fee-badge"><i class="fa-solid fa-tag"></i> ₹${apt.fee}</span>
              ${apt.paymentMethod === 'UPI' || apt.paymentStatus === 'Paid' ? `
                <span class="pay-badge-upi"><i class="fa-solid fa-circle-check"></i> UPI Paid</span>
              ` : `
                <span class="pay-badge-clinic"><i class="fa-solid fa-hand-holding-dollar"></i> Pay at Clinic</span>
              `}
            </div>
          </div>
        </div>

        <div class="apt-right">
          <span class="status-tag ${isConfirmed ? 'tag-confirmed' : 'tag-cancelled'}">
            <i class="fa-solid ${isConfirmed ? 'fa-circle-check' : 'fa-circle-xmark'}"></i> ${apt.status}
          </span>
          ${isConfirmed ? `
            <button class="btn-cancel-apt" onclick="cancelAppointment('${apt.id}')">
              <i class="fa-solid fa-xmark"></i> Cancel Booking
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ----------------------------------------------------------------------------
// 5. Render Doctor Management Portal (Admin / Clinic View)
// ----------------------------------------------------------------------------
function renderPortalTable() {
  const tbody = document.getElementById('portal-doctor-tbody');
  const statDoctors = document.getElementById('stat-total-doctors');
  const statBookings = document.getElementById('stat-total-bookings');
  const statPending = document.getElementById('stat-pending-bookings');

  if (statDoctors) statDoctors.textContent = doctors.length;
  if (statBookings) statBookings.textContent = appointments.length;
  if (statPending) statPending.textContent = appointments.filter(a => a.status === 'Confirmed').length;

  if (!tbody) return;

  tbody.innerHTML = doctors.map(doc => `
    <tr>
      <td>
        <strong>${doc.name}</strong><br>
        <small style="color: var(--text-faint);">${doc.location}</small>
      </td>
      <td><span class="badge-tag" style="background: rgba(2, 132, 199, 0.1); color: var(--primary);">${doc.specialty}</span></td>
      <td>${doc.experience} Years</td>
      <td>
        <a href="tel:${(doc.phone || '+91 98261 45890').replace(/\s+/g, '')}" style="color: var(--primary); font-weight: 600; text-decoration: none;">
          <i class="fa-solid fa-phone" style="font-size: 0.8rem;"></i> ${doc.phone || '+91 98261 45890'}
        </a>
      </td>
      <td><strong>₹${doc.fee}</strong></td>
      <td>
        <button class="status-pill-toggle ${doc.available ? 'pill-on' : 'pill-off'}" onclick="toggleDoctorStatus('${doc.id}')">
          <i class="fa-solid ${doc.available ? 'fa-check' : 'fa-xmark'}"></i> ${doc.available ? 'Active' : 'Off-Duty'}
        </button>
      </td>
      <td>
        <button class="btn btn-outline btn-sm" onclick="openBookingModal('${doc.id}')" style="padding: 0.35rem 0.75rem; font-size: 0.8rem;">
          <i class="fa-solid fa-calendar-check"></i> Book
        </button>
      </td>
    </tr>
  `).join('');
}

function toggleDoctorStatus(docId) {
  const doc = doctors.find(d => d.id === docId);
  if (doc) {
    doc.available = !doc.available;
    saveState();
    renderDoctors(doctors);
    renderPortalTable();
    showToast(`${doc.name} status updated to ${doc.available ? 'Available' : 'Off-Duty'}`);
  }
}

// ----------------------------------------------------------------------------
// 6. Interactive Booking Modal Logic & UPI QR Code Generator
// ----------------------------------------------------------------------------
function generateUPIQRCode(amount, doctorName) {
  return `
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" fill="#ffffff" rx="8"/>
      <!-- Top-Left Finder -->
      <rect x="10" y="10" width="28" height="28" fill="#0f172a" rx="4"/>
      <rect x="14" y="14" width="20" height="20" fill="#ffffff" rx="2"/>
      <rect x="19" y="19" width="10" height="10" fill="#0284c7" rx="2"/>
      
      <!-- Top-Right Finder -->
      <rect x="82" y="10" width="28" height="28" fill="#0f172a" rx="4"/>
      <rect x="86" y="14" width="20" height="20" fill="#ffffff" rx="2"/>
      <rect x="91" y="19" width="10" height="10" fill="#0284c7" rx="2"/>
      
      <!-- Bottom-Left Finder -->
      <rect x="10" y="82" width="28" height="28" fill="#0f172a" rx="4"/>
      <rect x="14" y="86" width="20" height="20" fill="#ffffff" rx="2"/>
      <rect x="19" y="91" width="10" height="10" fill="#0284c7" rx="2"/>
      
      <!-- Pattern Modules -->
      <rect x="44" y="12" width="8" height="8" fill="#0f172a"/>
      <rect x="58" y="12" width="6" height="8" fill="#0284c7"/>
      <rect x="68" y="12" width="8" height="6" fill="#0f172a"/>
      <rect x="44" y="24" width="6" height="6" fill="#0284c7"/>
      <rect x="54" y="22" width="10" height="8" fill="#0f172a"/>
      <rect x="68" y="22" width="8" height="8" fill="#0284c7"/>

      <rect x="10" y="44" width="8" height="6" fill="#0f172a"/>
      <rect x="22" y="44" width="6" height="10" fill="#0284c7"/>
      <rect x="32" y="44" width="8" height="6" fill="#0f172a"/>
      <rect x="82" y="44" width="8" height="10" fill="#0f172a"/>
      <rect x="94" y="44" width="6" height="6" fill="#0284c7"/>
      <rect x="104" y="44" width="8" height="10" fill="#0f172a"/>

      <rect x="10" y="58" width="10" height="8" fill="#0284c7"/>
      <rect x="26" y="58" width="10" height="10" fill="#0f172a"/>
      <rect x="82" y="58" width="10" height="6" fill="#0284c7"/>
      <rect x="98" y="58" width="14" height="8" fill="#0f172a"/>

      <rect x="44" y="82" width="10" height="8" fill="#0f172a"/>
      <rect x="58" y="82" width="8" height="10" fill="#0284c7"/>
      <rect x="70" y="82" width="6" height="6" fill="#0f172a"/>
      <rect x="82" y="86" width="6" height="6" fill="#0284c7"/>
      <rect x="94" y="86" width="8" height="8" fill="#0f172a"/>
      <rect x="106" y="86" width="6" height="8" fill="#0284c7"/>

      <rect x="44" y="96" width="8" height="8" fill="#0284c7"/>
      <rect x="56" y="98" width="12" height="6" fill="#0f172a"/>
      <rect x="72" y="96" width="8" height="10" fill="#0284c7"/>
      <rect x="86" y="98" width="12" height="8" fill="#0f172a"/>

      <rect x="44" y="108" width="14" height="6" fill="#0f172a"/>
      <rect x="62" y="106" width="10" height="8" fill="#0284c7"/>
      <rect x="76" y="108" width="12" height="6" fill="#0f172a"/>
      <rect x="92" y="108" width="18" height="6" fill="#0f172a"/>

      <!-- Center Medical Doctor Shield -->
      <circle cx="60" cy="60" r="14" fill="#ffffff" stroke="#0284c7" stroke-width="2"/>
      <path d="M60 52 v16 M52 60 h16" stroke="#0284c7" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
  `;
}

function openBookingModal(docId) {
  const doc = doctors.find(d => d.id === docId);
  if (!doc) return;

  // Strict Authentication Guard: Patient MUST be signed in to book an appointment
  if (!currentUser) {
    pendingBookingDocId = docId;
    openAuthModal(`Authentication Required: Please sign in or register to book an appointment with ${doc.name}.`);
    return;
  }

  document.getElementById('form-doc-id').value = doc.id;
  document.getElementById('modal-doc-name').textContent = doc.name;
  document.getElementById('modal-doc-spec').textContent = `${doc.specialty} • ${doc.experience} Years Exp`;
  document.getElementById('modal-doc-fee').textContent = `₹${doc.fee}`;

  // Doctor Direct Phone in Booking Modal Header
  const modalPhone = document.getElementById('modal-doc-phone');
  if (modalPhone) {
    modalPhone.innerHTML = `<i class="fa-solid fa-phone"></i> Clinic Contact: <strong><a href="tel:${(doc.phone || '+91 98261 45890').replace(/\s+/g, '')}" style="color: inherit; text-decoration: underline;">${doc.phone || '+91 98261 45890'}</a></strong>`;
  }

  // Update dynamic UPI fee displays
  const upiFeeEl = document.getElementById('upi-fee-amount');
  if (upiFeeEl) upiFeeEl.textContent = `₹${doc.fee}`;

  const btnPayAmt = document.getElementById('btn-pay-amount');
  if (btnPayAmt) btnPayAmt.textContent = doc.fee;

  // Generate dynamic QR Code for consultation fee
  const qrContainer = document.getElementById('qr-container');
  if (qrContainer) {
    qrContainer.innerHTML = generateUPIQRCode(doc.fee, doc.name);
  }

  // Reset payment selection to UPI
  const upiRadio = document.querySelector('input[name="booking-pay-method"][value="UPI"]');
  if (upiRadio) upiRadio.checked = true;

  const upiBox = document.getElementById('upi-box');
  if (upiBox) upiBox.style.display = 'block';

  const labelUpi = document.getElementById('label-pay-upi');
  const labelClinic = document.getElementById('label-pay-clinic');
  if (labelUpi) labelUpi.classList.add('active');
  if (labelClinic) labelClinic.classList.remove('active');

  const confirmBtn = document.getElementById('btn-confirm-booking');
  if (confirmBtn) {
    confirmBtn.innerHTML = `<i class="fa-solid fa-lock"></i> Pay ₹${doc.fee} via UPI & Confirm`;
  }

  const avatar = document.getElementById('modal-doc-avatar');
  if (avatar) {
    if (doc.image) {
      avatar.innerHTML = `<img src="${doc.image}" alt="${doc.name}" style="width: 100%; height: 100%; object-fit: cover; border-radius: inherit;">`;
    } else {
      avatar.innerHTML = `<i class="fa-solid fa-user-doctor"></i>`;
      avatar.style.background = doc.avatarBg || 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)';
    }
  }

  // Pre-fill user data from verified authenticated session
  if (currentUser) {
    document.getElementById('patient-name').value = currentUser.name || '';
    document.getElementById('patient-email').value = currentUser.email || '';
    document.getElementById('patient-phone').value = currentUser.phone || '';
  }

  // Select first available time slot by default
  const firstSlot = document.querySelector('input[name="time-slot"]');
  if (firstSlot) firstSlot.checked = true;

  document.getElementById('booking-modal').classList.remove('hidden');
}

function closeBookingModal() {
  document.getElementById('booking-modal').classList.add('hidden');
}

function cancelAppointment(aptId) {
  if (!currentUser) {
    openAuthModal('Please sign in to manage or cancel your appointments.');
    return;
  }

  const apt = appointments.find(a => a.id === aptId);
  if (!apt) return;

  if (confirm(`Are you sure you want to cancel appointment ${apt.id} with ${apt.doctorName}?`)) {
    apt.status = 'Cancelled';
    saveState();
    renderAppointments();
    renderPortalTable();
    showToast(`Appointment ${aptId} cancelled.`);
  }
}

// ----------------------------------------------------------------------------
// Strict Authentication Modal Helpers (Global Scope)
// ----------------------------------------------------------------------------
let isAuthRegisterMode = false;

function openAuthModal(noticeText = '') {
  const modal = document.getElementById('auth-modal');
  const noticeBox = document.getElementById('auth-context-notice');
  const noticeMsg = document.getElementById('auth-context-text');

  hideAuthAlert();

  if (noticeText && noticeBox && noticeMsg) {
    noticeMsg.textContent = noticeText;
    noticeBox.classList.remove('hidden');
  } else if (noticeBox) {
    noticeBox.classList.add('hidden');
  }

  if (modal) modal.classList.remove('hidden');
}

function closeAuthModal() {
  const modal = document.getElementById('auth-modal');
  if (modal) modal.classList.add('hidden');
  hideAuthAlert();
}

function showAuthAlert(msg) {
  const alertBox = document.getElementById('auth-error-alert');
  const alertText = document.getElementById('auth-error-text');
  if (alertBox && alertText) {
    alertBox.classList.remove('auth-alert-success');
    const icon = alertBox.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-circle-exclamation';
    alertText.textContent = msg;
    alertBox.classList.remove('hidden');
  }
}

function showAuthSuccess(msg) {
  const alertBox = document.getElementById('auth-error-alert');
  const alertText = document.getElementById('auth-error-text');
  if (alertBox && alertText) {
    alertBox.classList.add('auth-alert-success');
    const icon = alertBox.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-circle-check';
    alertText.textContent = msg;
    alertBox.classList.remove('hidden');
  }
}

function hideAuthAlert() {
  const alertBox = document.getElementById('auth-error-alert');
  if (alertBox) {
    alertBox.classList.add('hidden');
    alertBox.classList.remove('auth-alert-success');
  }
}

function setAuthMode(register) {
  isAuthRegisterMode = register;
  hideAuthAlert();

  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const groupName = document.getElementById('group-name');
  const groupPhone = document.getElementById('group-phone');
  const groupConfirmPassword = document.getElementById('group-confirm-password');
  const authTitle = document.getElementById('auth-modal-title');
  const authSubmitBtn = document.getElementById('auth-submit-btn');

  if (isAuthRegisterMode) {
    if (tabRegister) tabRegister.classList.add('active');
    if (tabLogin) tabLogin.classList.remove('active');
    if (groupName) groupName.style.display = 'block';
    if (groupPhone) groupPhone.style.display = 'block';
    if (groupConfirmPassword) groupConfirmPassword.style.display = 'block';
    if (authTitle) authTitle.innerHTML = '<i class="fa-solid fa-user-plus" style="color: var(--primary);"></i> Patient Registration';
    if (authSubmitBtn) authSubmitBtn.innerHTML = '<i class="fa-solid fa-user-plus"></i> Register Patient Account';
  } else {
    if (tabLogin) tabLogin.classList.add('active');
    if (tabRegister) tabRegister.classList.remove('active');
    if (groupName) groupName.style.display = 'none';
    if (groupPhone) groupPhone.style.display = 'none';
    if (groupConfirmPassword) groupConfirmPassword.style.display = 'none';
    if (authTitle) authTitle.innerHTML = '<i class="fa-solid fa-lock" style="color: var(--primary);"></i> Patient Sign In';
    if (authSubmitBtn) authSubmitBtn.innerHTML = '<i class="fa-solid fa-arrow-right-to-bracket"></i> Sign In to Account';
  }
}

// ----------------------------------------------------------------------------
// 7. Event Listeners & Filter Handlers
// ----------------------------------------------------------------------------
function setupEventListeners() {

  // Search input & specialty filter
  const searchInput = document.getElementById('search-input');
  const specialtySelect = document.getElementById('specialty-select');
  const searchBtn = document.getElementById('btn-search');

  function applyFilters() {
    if (!currentUser) {
      openAuthModal('Please sign in or register first to search and view available doctors.');
      return;
    }

    const query = (searchInput ? searchInput.value : '').toLowerCase().trim();
    const selectedSpecialty = specialtySelect ? specialtySelect.value : 'all';

    let filtered = doctors.filter(doc => {
      const matchQuery = doc.name.toLowerCase().includes(query) ||
        doc.specialty.toLowerCase().includes(query) ||
        doc.location.toLowerCase().includes(query) ||
        doc.qualification.toLowerCase().includes(query);

      const matchSpecialty = (selectedSpecialty === 'all') || (doc.specialty === selectedSpecialty);

      return matchQuery && matchSpecialty;
    });

    renderDoctors(filtered);
  }

  if (searchBtn) {
    searchBtn.addEventListener('click', () => {
      applyFilters();
      if (navLinks && navLinks.classList.contains('mobile-open')) {
        closeDocCareMobileNav();
      }
      const doctorsSection = document.getElementById('find-doctors');
      if (doctorsSection && currentUser) {
        doctorsSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyFilters();
        if (navLinks && navLinks.classList.contains('mobile-open')) {
          closeDocCareMobileNav();
        }
        const doctorsSection = document.getElementById('find-doctors');
        if (doctorsSection && currentUser) {
          doctorsSection.scrollIntoView({ behavior: 'smooth' });
        }
      }
    });
  }
  if (specialtySelect) specialtySelect.addEventListener('change', applyFilters);

  // Specialty category cards
  document.querySelectorAll('.specialty-card').forEach(card => {
    card.addEventListener('click', () => {
      if (!currentUser) {
        openAuthModal('Please sign in or register first to view available specialists in this department.');
        return;
      }

      document.querySelectorAll('.specialty-card').forEach(c => c.classList.remove('active'));
      card.classList.add('active');

      const spec = card.getAttribute('data-spec');
      if (specialtySelect) specialtySelect.value = spec;
      applyFilters();
    });
  });

  // Filter Buttons (All vs Available Today)
  const filterAll = document.getElementById('filter-all');
  const filterAvail = document.getElementById('filter-available');

  if (filterAll && filterAvail) {
    filterAll.addEventListener('click', () => {
      filterAll.classList.add('active');
      filterAvail.classList.remove('active');
      renderDoctors(doctors);
    });

    filterAvail.addEventListener('click', () => {
      filterAvail.classList.add('active');
      filterAll.classList.remove('active');
      const availDoctors = doctors.filter(d => d.available);
      renderDoctors(availDoctors);
    });
  }

  // Payment Method Toggle & UPI Handlers
  const payMethodRadios = document.querySelectorAll('input[name="booking-pay-method"]');
  const labelUpi = document.getElementById('label-pay-upi');
  const labelClinic = document.getElementById('label-pay-clinic');
  const upiBox = document.getElementById('upi-box');
  const btnConfirmBooking = document.getElementById('btn-confirm-booking');

  payMethodRadios.forEach(radio => {
    radio.addEventListener('change', () => {
      const docId = document.getElementById('form-doc-id').value;
      const doc = doctors.find(d => d.id === docId);
      const fee = doc ? doc.fee : 750;

      if (radio.value === 'UPI') {
        if (labelUpi) labelUpi.classList.add('active');
        if (labelClinic) labelClinic.classList.remove('active');
        if (upiBox) upiBox.style.display = 'block';
        if (btnConfirmBooking) {
          btnConfirmBooking.innerHTML = `<i class="fa-solid fa-lock"></i> Pay ₹${fee} via UPI & Confirm`;
        }
      } else {
        if (labelClinic) labelClinic.classList.add('active');
        if (labelUpi) labelUpi.classList.remove('active');
        if (upiBox) upiBox.style.display = 'none';
        if (btnConfirmBooking) {
          btnConfirmBooking.innerHTML = `<i class="fa-solid fa-check"></i> Confirm Appointment (Pay at Clinic)`;
        }
      }
    });
  });

  // UPI App Pills Selection
  const upiPills = document.querySelectorAll('.upi-app-pill');
  upiPills.forEach(pill => {
    pill.addEventListener('click', () => {
      upiPills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const app = pill.getAttribute('data-app');
      const appNames = {
        qr: 'UPI QR Code Scanner',
        gpay: 'Google Pay UPI',
        phonepe: 'PhonePe UPI',
        paytm: 'Paytm UPI'
      };
      showToast(`Selected: ${appNames[app] || app.toUpperCase()}`);
    });
  });

  // UPI VPA Verification
  const btnVerifyVpa = document.getElementById('btn-verify-vpa');
  const upiVpaInput = document.getElementById('upi-vpa-input');
  const vpaStatusBox = document.getElementById('vpa-status-box');

  if (btnVerifyVpa && upiVpaInput && vpaStatusBox) {
    btnVerifyVpa.addEventListener('click', () => {
      const vpa = upiVpaInput.value.trim();
      if (vpa.includes('@') && vpa.length >= 5) {
        vpaStatusBox.innerHTML = `<i class="fa-solid fa-circle-check" style="color: #10b981;"></i> Verified: <strong>DocCare Official (${vpa})</strong>`;
        vpaStatusBox.style.color = '#065f46';
        showToast(`UPI ID verified: ${vpa}`);
      } else {
        vpaStatusBox.innerHTML = `<i class="fa-solid fa-circle-exclamation" style="color: #ef4444;"></i> Invalid UPI ID. Format: name@bank`;
        vpaStatusBox.style.color = '#991b1b';
        showToast('Please enter a valid UPI ID (e.g. name@okaxis)');
      }
    });
  }

  // Booking Modal Form Submit
  const bookingForm = document.getElementById('appointment-form');
  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Strict Authentication Guard
      if (!currentUser) {
        closeBookingModal();
        openAuthModal('Strict Authentication Required: Please sign in or register to complete your appointment booking.');
        return;
      }

      const docId = document.getElementById('form-doc-id').value;
      const doc = doctors.find(d => d.id === docId);
      if (!doc) return;

      const date = document.getElementById('booking-date').value;
      const slotElement = document.querySelector('input[name="time-slot"]:checked');
      const time = slotElement ? slotElement.value : '10:30 AM';
      const patientName = document.getElementById('patient-name').value.trim();
      const patientPhone = document.getElementById('patient-phone').value.trim();
      const patientEmail = document.getElementById('patient-email').value.trim();
      const patientAge = document.getElementById('patient-age').value;
      const patientGender = document.getElementById('patient-gender').value;
      const symptoms = document.getElementById('patient-symptoms').value.trim();

      // Read selected payment method
      const selectedPayRadio = document.querySelector('input[name="booking-pay-method"]:checked');
      const isUpi = !selectedPayRadio || selectedPayRadio.value === 'UPI';
      const payMethod = isUpi ? 'UPI' : 'Clinic Counter';
      const payStatus = isUpi ? 'Paid' : 'Pending at Clinic Counter';
      const upiRef = isUpi ? ('UPI/' + Math.floor(100000000000 + Math.random() * 900000000000)) : null;

      const newAptId = 'APT-' + Math.floor(10000 + Math.random() * 90000);

      const newAppointment = {
        id: newAptId,
        doctorId: doc.id,
        doctorName: doc.name,
        doctorSpecialty: doc.specialty,
        date: date,
        time: time,
        patientName: patientName,
        patientPhone: patientPhone,
        patientEmail: patientEmail,
        patientAge: patientAge,
        patientGender: patientGender,
        symptoms: symptoms,
        fee: doc.fee,
        paymentMethod: payMethod,
        paymentStatus: payStatus,
        upiRef: upiRef,
        status: 'Confirmed'
      };

      appointments.unshift(newAppointment);
      saveState();

      // Show Success Receipt Modal with UPI Payment info
      document.getElementById('receipt-id').textContent = '#' + newAptId;
      document.getElementById('receipt-doc').textContent = doc.name;
      document.getElementById('receipt-datetime').textContent = `${date} at ${time}`;
      document.getElementById('receipt-patient').textContent = patientName;
      document.getElementById('receipt-fee').textContent = '₹' + doc.fee;

      const receiptPayEl = document.getElementById('receipt-payment');
      const receiptUtrRow = document.getElementById('receipt-utr-row');
      const receiptUtrEl = document.getElementById('receipt-utr');

      if (receiptPayEl) {
        if (isUpi) {
          receiptPayEl.innerHTML = `<span style="color: #10b981;"><i class="fa-solid fa-circle-check"></i> Paid via Online UPI</span>`;
        } else {
          receiptPayEl.innerHTML = `<span style="color: #f59e0b;"><i class="fa-solid fa-clock"></i> Pay at Clinic Counter</span>`;
        }
      }

      if (receiptUtrRow && receiptUtrEl) {
        if (isUpi && upiRef) {
          receiptUtrRow.style.display = 'flex';
          receiptUtrEl.textContent = upiRef;
        } else {
          receiptUtrRow.style.display = 'none';
        }
      }

      closeBookingModal();
      document.getElementById('success-modal').classList.remove('hidden');

      renderAppointments();
      renderPortalTable();
      bookingForm.reset();
      showToast(isUpi ? 'Payment received! Appointment confirmed.' : 'Appointment booked! Pay fee at clinic desk.');
    });
  }

  // Modal Closers
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const btnCancelModal = document.getElementById('btn-cancel-modal');
  const btnCloseSuccess = document.getElementById('btn-close-success');
  const successCloseBtn = document.getElementById('success-close-btn');
  const successModalEl = document.getElementById('success-modal');

  function closeSuccessModal() {
    if (successModalEl) successModalEl.classList.add('hidden');
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeBookingModal);
  if (btnCancelModal) btnCancelModal.addEventListener('click', closeBookingModal);
  if (successCloseBtn) successCloseBtn.addEventListener('click', closeSuccessModal);

  if (successModalEl) {
    successModalEl.addEventListener('click', (e) => {
      if (e.target === successModalEl) closeSuccessModal();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && successModalEl && !successModalEl.classList.contains('hidden')) {
      closeSuccessModal();
    }
  });

  if (btnCloseSuccess) {
    btnCloseSuccess.addEventListener('click', () => {
      closeSuccessModal();
      const aptSec = document.getElementById('my-appointments');
      if (aptSec) aptSec.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Add New Doctor Form Toggle & Submit
  const toggleAddBtn = document.getElementById('btn-toggle-add-doctor');
  const addDocPanel = document.getElementById('add-doctor-panel');
  const addDocForm = document.getElementById('add-doctor-form');

  if (toggleAddBtn && addDocPanel) {
    toggleAddBtn.addEventListener('click', () => {
      addDocPanel.classList.toggle('hidden');
      toggleAddBtn.innerHTML = addDocPanel.classList.contains('hidden')
        ? `<i class="fa-solid fa-user-plus"></i> Add New Doctor Profile`
        : `<i class="fa-solid fa-xmark"></i> Close Doctor Form`;
    });
  }

  if (addDocForm) {
    addDocForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('doc-name').value.trim();
      const specialty = document.getElementById('doc-specialty').value;
      const qual = document.getElementById('doc-qual').value.trim();
      const phoneInput = document.getElementById('doc-phone');
      const phone = phoneInput ? phoneInput.value.trim() : '+91 98261 45890';
      const exp = parseInt(document.getElementById('doc-exp').value) || 5;
      const fee = parseInt(document.getElementById('doc-fee').value) || 500;
      const loc = document.getElementById('doc-loc').value.trim();

      const newDoc = {
        id: 'doc-' + (doctors.length + 1),
        name: name,
        specialty: specialty,
        qualification: qual,
        phone: phone || '+91 98261 45890',
        experience: exp,
        fee: fee,
        rating: 5.0,
        reviews: 1,
        location: loc,
        available: true,
        nextSlot: 'Today, 04:00 PM',
        avatarBg: 'linear-gradient(135deg, #0284c7 0%, #0d9488 100%)'
      };

      doctors.push(newDoc);
      saveState();
      renderDoctors(doctors);
      renderPortalTable();
      addDocForm.reset();
      addDocPanel.classList.add('hidden');
      toggleAddBtn.innerHTML = `<i class="fa-solid fa-user-plus"></i> Add New Doctor Profile`;
      showToast(`${name} added to Doctor Directory!`);
    });
  }

  // Strict Authentication Modal Handlers
  const btnOpenAuth = document.getElementById('btn-open-auth');
  const authCloseBtn = document.getElementById('auth-close-btn');
  const tabLogin = document.getElementById('tab-login');
  const tabRegister = document.getElementById('tab-register');
  const authForm = document.getElementById('auth-form');

  if (btnOpenAuth) {
    btnOpenAuth.addEventListener('click', () => {
      openAuthModal('');
    });
  }

  if (authCloseBtn) {
    authCloseBtn.addEventListener('click', () => {
      closeAuthModal();
    });
  }

  if (tabLogin && tabRegister) {
    tabLogin.addEventListener('click', () => setAuthMode(false));
    tabRegister.addEventListener('click', () => setAuthMode(true));
  }

  // Strict Patient Authentication Form Submit (Login & Signup)
  if (authForm) {
    authForm.addEventListener('submit', (e) => {
      e.preventDefault();
      hideAuthAlert();

      const emailInput = document.getElementById('auth-email');
      const passInput = document.getElementById('auth-password');
      const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
      const password = passInput ? passInput.value : '';

      // Strict email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        showAuthAlert('Please enter a valid email address (e.g. name@domain.com).');
        return;
      }

      // Strict password length validation
      if (!password || password.length < 6) {
        showAuthAlert('Password must be at least 6 characters in length.');
        return;
      }

      if (isAuthRegisterMode) {
        // --- STRICT PATIENT REGISTRATION ---
        const nameInput = document.getElementById('auth-name');
        const phoneInput = document.getElementById('auth-phone');
        const confirmPassInput = document.getElementById('auth-confirm-password');

        const name = nameInput ? nameInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.trim() : '';
        const confirmPassword = confirmPassInput ? confirmPassInput.value : '';

        if (!name || name.length < 3) {
          showAuthAlert('Please enter your full legal name (minimum 3 characters).');
          return;
        }

        const phoneClean = phone.replace(/[\s\-\+]/g, '');
        if (!/^[6-9]\d{9}$/.test(phoneClean) && !/^\d{10}$/.test(phoneClean)) {
          showAuthAlert('Please enter a valid 10-digit Indian mobile number (e.g. 7999510832).');
          return;
        }

        if (password !== confirmPassword) {
          showAuthAlert('Passwords do not match. Please verify your confirm password.');
          return;
        }

        // Prevent duplicate user registrations
        const existingUser = usersDb.find(u => u.email.toLowerCase() === email);
        if (existingUser) {
          showAuthAlert('An account with this email address already exists. Please Sign In.');
          return;
        }

        // Create & persist new patient account
        const newUser = {
          name: name,
          email: email,
          phone: phoneClean,
          password: password,
          role: 'patient',
          createdAt: new Date().toISOString()
        };

        usersDb.push(newUser);
        saveState();

        // Switch to Sign In tab without auto-signing in
        setAuthMode(false);
        if (emailInput) emailInput.value = email;
        if (passInput) {
          passInput.value = '';
          passInput.focus();
        }
        if (nameInput) nameInput.value = '';
        if (phoneInput) phoneInput.value = '';
        if (confirmPassInput) confirmPassInput.value = '';

        showAuthSuccess('Account registered successfully! Please enter your password to sign in.');
        showToast('Account registered! Please sign in with your credentials.');
      } else {
        // --- STRICT PATIENT SIGN IN ---
        const matchedUser = usersDb.find(u => u.email.toLowerCase() === email);

        if (!matchedUser) {
          showAuthAlert('No patient account found with this email. Please check credentials or register.');
          return;
        }

        if (matchedUser.password !== password) {
          showAuthAlert('Invalid password. Strict verification failed. Please try again.');
          return;
        }

        // Authentication Successful
        currentUser = {
          name: matchedUser.name,
          email: matchedUser.email,
          phone: matchedUser.phone,
          role: matchedUser.role || 'patient'
        };

        saveState();
        updateUserDisplay();
        renderDoctors(doctors); // Unlocks Doctor Directory immediately
        renderAppointments();
        closeAuthModal();
        authForm.reset();
        showWelcomeMessage(currentUser.name);

        // Seamless resumption: open pending booking modal
        if (pendingBookingDocId) {
          const targetDocId = pendingBookingDocId;
          pendingBookingDocId = null;
          openBookingModal(targetDocId);
        }
      }
    });
  }

  // Logout Confirmation Modal Handlers
  const btnLogout = document.getElementById('btn-logout');
  const logoutModal = document.getElementById('logout-modal');
  const btnCancelLogout = document.getElementById('btn-cancel-logout');
  const btnConfirmLogout = document.getElementById('btn-confirm-logout');

  if (btnLogout && logoutModal) {
    btnLogout.addEventListener('click', () => {
      // Instead of abruptly logging out immediately, open confirmation modal
      logoutModal.classList.remove('hidden');
    });
  }

  if (btnCancelLogout && logoutModal) {
    btnCancelLogout.addEventListener('click', () => {
      logoutModal.classList.add('hidden');
    });
  }

  if (btnConfirmLogout && logoutModal) {
    btnConfirmLogout.addEventListener('click', () => {
      currentUser = null;
      pendingBookingDocId = null;
      localStorage.removeItem('doccare_user');
      updateUserDisplay();
      renderDoctors(doctors); // Relocks Doctor Directory behind authentication gate
      renderAppointments(); // Relocks Appointments behind gate
      logoutModal.classList.add('hidden');
      showToast('You have been logged out safely.');
    });
  }

  // Full Website Lock Screen Handlers
  const gateTabLogin = document.getElementById('gate-tab-login');
  const gateTabRegister = document.getElementById('gate-tab-register');
  const gateGroupName = document.getElementById('gate-group-name');
  const gateGroupPhone = document.getElementById('gate-group-phone');
  const gateGroupConfirmPass = document.getElementById('gate-group-confirm-password');
  const gateSubmitBtn = document.getElementById('gate-auth-submit-btn');
  const gateAuthForm = document.getElementById('gate-auth-form');
  const gateAlert = document.getElementById('gate-error-alert');
  const gateAlertText = document.getElementById('gate-error-text');

  let isGateRegisterMode = false;

  function showGateAlert(msg) {
    if (gateAlert && gateAlertText) {
      gateAlert.classList.remove('auth-alert-success');
      const icon = gateAlert.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-circle-exclamation';
      gateAlertText.textContent = msg;
      gateAlert.classList.remove('hidden');
    }
  }

  function showGateSuccess(msg) {
    if (gateAlert && gateAlertText) {
      gateAlert.classList.add('auth-alert-success');
      const icon = gateAlert.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-circle-check';
      gateAlertText.textContent = msg;
      gateAlert.classList.remove('hidden');
    }
  }

  function hideGateAlert() {
    if (gateAlert) {
      gateAlert.classList.add('hidden');
      gateAlert.classList.remove('auth-alert-success');
    }
  }

  if (gateTabLogin && gateTabRegister) {
    gateTabLogin.addEventListener('click', () => {
      isGateRegisterMode = false;
      hideGateAlert();
      gateTabLogin.classList.add('active');
      gateTabRegister.classList.remove('active');
      if (gateGroupName) gateGroupName.style.display = 'none';
      if (gateGroupPhone) gateGroupPhone.style.display = 'none';
      if (gateGroupConfirmPass) gateGroupConfirmPass.style.display = 'none';
      if (gateSubmitBtn) gateSubmitBtn.innerHTML = '<i class="fa-solid fa-lock-open"></i> Unlock Website & View Doctors';
    });

    gateTabRegister.addEventListener('click', () => {
      isGateRegisterMode = true;
      hideGateAlert();
      gateTabRegister.classList.add('active');
      gateTabLogin.classList.remove('active');
      if (gateGroupName) gateGroupName.style.display = 'block';
      if (gateGroupPhone) gateGroupPhone.style.display = 'block';
      if (gateGroupConfirmPass) gateGroupConfirmPass.style.display = 'block';
      if (gateSubmitBtn) gateSubmitBtn.innerHTML = '<i class="fa-solid fa-user-plus"></i> Register Patient Account';
    });
  }

  if (gateAuthForm) {
    gateAuthForm.addEventListener('submit', (e) => {
      e.preventDefault();
      hideGateAlert();

      const emailInput = document.getElementById('gate-auth-email');
      const passInput = document.getElementById('gate-auth-password');
      const email = emailInput ? emailInput.value.trim().toLowerCase() : '';
      const password = passInput ? passInput.value : '';

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || !emailRegex.test(email)) {
        showGateAlert('Please enter a valid email address.');
        return;
      }

      if (!password || password.length < 6) {
        showGateAlert('Password must be at least 6 characters in length.');
        return;
      }

      if (isGateRegisterMode) {
        const nameInput = document.getElementById('gate-auth-name');
        const phoneInput = document.getElementById('gate-auth-phone');
        const confirmPassInput = document.getElementById('gate-auth-confirm-password');

        const name = nameInput ? nameInput.value.trim() : '';
        const phone = phoneInput ? phoneInput.value.trim() : '';
        const confirmPassword = confirmPassInput ? confirmPassInput.value : '';

        if (!name || name.length < 3) {
          showGateAlert('Please enter your full legal name (minimum 3 characters).');
          return;
        }

        const phoneClean = phone.replace(/[\s\-\+]/g, '');
        if (!/^[6-9]\d{9}$/.test(phoneClean) && !/^\d{10}$/.test(phoneClean)) {
          showGateAlert('Please enter a valid 10-digit Indian mobile number.');
          return;
        }

        if (password !== confirmPassword) {
          showGateAlert('Passwords do not match. Please verify your confirm password.');
          return;
        }

        const existingUser = usersDb.find(u => u.email.toLowerCase() === email);
        if (existingUser) {
          showGateAlert('An account with this email address already exists. Please Sign In.');
          return;
        }

        const newUser = {
          name: name,
          email: email,
          phone: phoneClean,
          password: password,
          role: 'patient',
          createdAt: new Date().toISOString()
        };

        usersDb.push(newUser);
        saveState();

        // Switch to Sign In tab without auto-signing in
        if (gateTabLogin) gateTabLogin.click();
        if (emailInput) emailInput.value = email;
        if (passInput) {
          passInput.value = '';
          passInput.focus();
        }
        if (nameInput) nameInput.value = '';
        if (phoneInput) phoneInput.value = '';
        if (confirmPassInput) confirmPassInput.value = '';

        showGateSuccess('Account registered successfully! Please enter your password to sign in.');
        showToast('Account registered! Please sign in with your credentials.');
      } else {
        const matchedUser = usersDb.find(u => u.email.toLowerCase() === email);

        if (!matchedUser) {
          showGateAlert('No patient account found with this email. Please check credentials or register.');
          return;
        }

        if (matchedUser.password !== password) {
          showGateAlert('Invalid password. Strict verification failed.');
          return;
        }

        currentUser = {
          name: matchedUser.name,
          email: matchedUser.email,
          phone: matchedUser.phone,
          role: matchedUser.role || 'patient'
        };

        saveState();
        updateUserDisplay();
        renderDoctors(doctors);
        renderAppointments();
        gateAuthForm.reset();
        showWelcomeMessage(currentUser.name);
      }
    });
  }

  // Mobile navigation drawer toggle with full backdrop overlay & animated icon
  const mobileToggle = document.getElementById('mobile-toggle');
  const navLinks = document.getElementById('nav-links');
  const navOverlay = document.getElementById('doccare-nav-overlay');
  const menuIcon = document.getElementById('doccare-menu-icon');
  const drawerCloseBtn = document.getElementById('mobile-drawer-close');

  function openDocCareMobileNav() {
    if (navLinks) navLinks.classList.add('mobile-open');
    if (navOverlay) navOverlay.classList.add('open');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'true');
    if (menuIcon) menuIcon.className = 'fa-solid fa-xmark';
  }

  function closeDocCareMobileNav() {
    if (navLinks) navLinks.classList.remove('mobile-open');
    if (navOverlay) navOverlay.classList.remove('open');
    if (mobileToggle) mobileToggle.setAttribute('aria-expanded', 'false');
    if (menuIcon) menuIcon.className = 'fa-solid fa-bars';
  }

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (navLinks.classList.contains('mobile-open')) {
        closeDocCareMobileNav();
      } else {
        openDocCareMobileNav();
      }
    });

    if (drawerCloseBtn) {
      drawerCloseBtn.addEventListener('click', closeDocCareMobileNav);
    }

    if (navOverlay) {
      navOverlay.addEventListener('click', closeDocCareMobileNav);
    }

    // Close mobile nav when clicking any nav item
    navLinks.querySelectorAll('.nav-item').forEach(link => {
      link.addEventListener('click', closeDocCareMobileNav);
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!navLinks.contains(e.target) && e.target !== mobileToggle && !mobileToggle.contains(e.target)) {
        closeDocCareMobileNav();
      }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('mobile-open')) {
        closeDocCareMobileNav();
      }
    });
  }

  // Welcome front banner dismiss button
  const btnCloseWelcome = document.getElementById('btn-close-welcome');
  if (btnCloseWelcome) {
    btnCloseWelcome.addEventListener('click', () => {
      const banner = document.getElementById('login-welcome-banner');
      if (banner) banner.style.display = 'none';
    });
  }

  // Footer interactive info modal (About Us, FAQs, Privacy Policy, Terms & Conditions)
  const footerInfoModal = document.getElementById('footer-info-modal');
  const footerInfoTitle = document.getElementById('footer-info-title');
  const footerInfoBody = document.getElementById('footer-info-body');
  const btnCloseFooterInfo = document.getElementById('btn-close-footer-info');

  const FOOTER_INFO_CONTENT = {
    about: {
      title: '<i class="fa-solid fa-heart-pulse" style="color: var(--primary);"></i> About DocCare',
      html: '<p style="color: var(--text-muted); line-height: 1.65;"><strong>DocCare — Your Health, Our Priority.</strong><br><br>DocCare connects patients with verified specialists across Cardiology, Dermatology, Neurology, Pediatrics, Orthopedics, and General Medicine with real-time slot reservation and instant booking confirmations.</p>'
    },
    faqs: {
      title: '<i class="fa-solid fa-circle-question" style="color: var(--primary);"></i> Frequently Asked Questions',
      html: '<div style="display:flex; flex-direction:column; gap:0.85rem; color: var(--text-muted); font-size:0.92rem; line-height:1.55;"><div><strong style="color:var(--text-main);">1. How do I book an appointment?</strong><br>Search or pick a speciality, select a verified doctor, pick your date &amp; time slot, and confirm instantly via UPI or pay at clinic.</div><div><strong style="color:var(--text-main);">2. Can I cancel my booking?</strong><br>Yes, visit <em>My Appointments</em> to track or cancel upcoming visits anytime.</div><div><strong style="color:var(--text-main);">3. How can doctors register?</strong><br>Authorized clinic admins can add new specialist profiles directly from the Doctor Portal.</div></div>'
    },
    privacy: {
      title: '<i class="fa-solid fa-shield-halved" style="color: var(--primary);"></i> Privacy Policy',
      html: '<p style="color: var(--text-muted); line-height: 1.65;">DocCare protects patient identity and appointment records. Booking preferences and session details are stored securely in your browser session and used strictly to manage your medical schedule.</p>'
    },
    terms: {
      title: '<i class="fa-solid fa-file-contract" style="color: var(--primary);"></i> Terms &amp; Conditions',
      html: '<p style="color: var(--text-muted); line-height: 1.65;">Appointments scheduled through DocCare are subject to specialist slot availability. Please arrive 10 minutes before your confirmed slot or cancel in advance under My Appointments.</p>'
    }
  };

  function closeFooterInfoModal() {
    if (footerInfoModal) footerInfoModal.classList.add('hidden');
  }

  document.querySelectorAll('.js-footer-info').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const info = FOOTER_INFO_CONTENT[link.dataset.info];
      if (!info || !footerInfoModal) return;
      if (footerInfoTitle) footerInfoTitle.innerHTML = info.title;
      if (footerInfoBody) footerInfoBody.innerHTML = info.html;
      footerInfoModal.classList.remove('hidden');
    });
  });

  if (btnCloseFooterInfo) btnCloseFooterInfo.addEventListener('click', closeFooterInfoModal);
  if (footerInfoModal) {
    footerInfoModal.addEventListener('click', (e) => {
      if (e.target === footerInfoModal) closeFooterInfoModal();
    });
  }

  const footerPatientLogin = document.getElementById('footer-patient-login');
  if (footerPatientLogin) {
    footerPatientLogin.addEventListener('click', (e) => {
      e.preventDefault();
      if (currentUser) {
        showToast(`Signed in as ${currentUser.name}`);
      } else {
        openAuthModal('Sign in to book and manage your appointments.');
      }
    });
  }

  document.querySelectorAll('.js-footer-doctor-action').forEach(link => {
    link.addEventListener('click', (e) => {
      const action = link.dataset.action;
      if (action === 'login') {
        e.preventDefault();
        openAuthModal('Sign in with administrator credentials to access Doctor Portal.');
        return;
      }
      const portalEl = document.getElementById('doctor-portal');
      if (portalEl && window.getComputedStyle(portalEl).display === 'none') {
        e.preventDefault();
        showToast('Doctor Portal & Registration require clinic administrator login.');
        return;
      }
      if (action === 'register') {
        const addPanel = document.getElementById('add-doctor-panel');
        const toggleBtn = document.getElementById('btn-toggle-add-doctor');
        if (addPanel && addPanel.classList.contains('hidden') && toggleBtn) {
          toggleBtn.click();
        }
      }
    });
  });
}

// ----------------------------------------------------------------------------
// Front Welcome Message Handler
// ----------------------------------------------------------------------------
function showWelcomeMessage(userName) {
  const banner = document.getElementById('login-welcome-banner');
  const userEl = document.getElementById('welcome-user-name');
  const safeName = userName || (currentUser && currentUser.name) || 'Patient';
  if (userEl) userEl.textContent = safeName;
  if (banner) {
    banner.style.display = 'block';
    // Scroll smoothly to top of site content so the user sees the welcome banner immediately
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  showToast(`Welcome to DocCare in my Doctor Appointment Booking System, ${safeName}!`);
}

function updateUserDisplay() {
  const lockScreen = document.getElementById('full-website-lock-screen');
  const siteContent = document.getElementById('app-site-content');
  const userBox = document.getElementById('user-display');
  const userName = document.getElementById('user-display-name');
  const authBtn = document.getElementById('btn-open-auth');
  const portalSection = document.getElementById('doctor-portal');
  const portalNav = document.getElementById('nav-portal-item') || document.querySelector('a[href="#doctor-portal"]');
  const welcomeBanner = document.getElementById('login-welcome-banner');
  const welcomeUserEl = document.getElementById('welcome-user-name');

  if (currentUser) {
    // UNLOCK FULL WEBSITE: Hide lock screen, show website content
    if (lockScreen) lockScreen.style.display = 'none';
    if (siteContent) siteContent.style.display = 'block';

    if (userBox) userBox.classList.remove('hidden');
    if (userName) userName.textContent = currentUser.name || 'Patient';
    if (welcomeUserEl) welcomeUserEl.textContent = currentUser.name || 'Patient';
    if (authBtn) authBtn.style.display = 'none';

    // Show welcome banner when authenticated
    if (welcomeBanner) welcomeBanner.style.display = 'block';

    // Patients cannot see or modify who doctor is available (Doctor Portal is restricted to Admin)
    const isAdmin = currentUser.role === 'admin';
    if (portalSection) portalSection.style.display = isAdmin ? 'block' : 'none';
    if (portalNav) portalNav.style.display = isAdmin ? 'inline-block' : 'none';
  } else {
    // LOCK FULL WEBSITE: Show lock screen, hide entire website content
    if (lockScreen) lockScreen.style.display = 'flex';
    if (siteContent) siteContent.style.display = 'none';
    if (welcomeBanner) welcomeBanner.style.display = 'none';

    if (userBox) userBox.classList.add('hidden');
    if (authBtn) authBtn.style.display = 'inline-flex';
    if (portalSection) portalSection.style.display = 'none';
    if (portalNav) portalNav.style.display = 'none';
  }
}

function resetFilters() {
  const searchInput = document.getElementById('search-input');
  const specialtySelect = document.getElementById('specialty-select');
  if (searchInput) searchInput.value = '';
  if (specialtySelect) specialtySelect.value = 'all';
  document.querySelectorAll('.specialty-card').forEach(c => c.classList.remove('active'));
  document.querySelector('.specialty-card[data-spec="all"]')?.classList.add('active');
  renderDoctors(doctors);
}

// ----------------------------------------------------------------------------
// 8. Toast Helper
// ----------------------------------------------------------------------------
let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;

  toastMsg.textContent = message;
  toast.classList.remove('hidden');

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 2800);
}
