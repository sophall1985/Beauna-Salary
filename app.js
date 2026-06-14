const STORAGE_KEY = "beauna-salary-commission-v1";
const REMEMBER_KEY = "beauna-salary-remember-login-v1";
const SEEN_NOTICES_KEY = "beauna-salary-seen-notices-v1";

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const i18n = {
  en: {
    appName: "Beauna Salary & Commission",
    tagline: "Daily commission, attendance deductions, and monthly payroll for Beauna beauty spa.",
    login: "Login",
    role: "Role",
    admin: "Admin",
    staff: "Staff",
    password: "Password",
    rememberLogin: "Remember login",
    notification: "Notification",
    staffName: "Staff",
    language: "Language",
    logout: "Logout",
    dashboard: "Dashboard",
    commissionEntry: "Commission Entry",
    myHistory: "My History",
    staffManagement: "Staff",
    products: "Products",
    attendance: "Attendance",
    commissionReview: "Commission Review",
    payroll: "Payroll",
    settings: "Settings",
    backup: "Backup",
    allStaff: "All Staff",
    resetStaffData: "Reset Staff Data",
    resetPanelData: "Reset Panel Data",
    resetData: "Reset Data",
    dashboardStaffHint: "Choose a month and staff member to review monthly totals.",
    date: "Date",
    category: "Category",
    invoiceAmount: "Invoice Amount",
    invoiceCurrency: "Invoice Currency",
    usdCurrency: "US Dollar",
    khrCurrency: "Khmer Riel",
    originalInvoice: "Original Invoice",
    quantity: "Quantity",
    bodyParts: "Body Parts",
    invoiceUpload: "Invoice Upload",
    viewInvoice: "View Invoice",
    close: "Close",
    openFile: "Download File",
    notes: "Notes",
    submit: "Submit",
    save: "Save",
    delete: "Delete",
    edit: "Edit",
    cancel: "Cancel",
    serviceNormal: "Normal Service",
    serviceLaser: "Laser Machine Service",
    serviceNurse: "Nurse Service",
    productSale: "Product Sale",
    commission: "Commission",
    total: "Total",
    baseSalary: "Base Salary",
    lateDays: "Late Days",
    absentNotice: "Absent With Notice",
    absentNoNotice: "Absent Without Notice",
    weekendAbsent: "Weekend Absent",
    approvedLeave: "Approved Leave",
    dayOffUsed: "Day Off Used",
    allowedDaysOff: "Allowed Days Off",
    weekendDeductionDays: "Weekend Deduction Days",
    totalDayDeduction: "Total Day Deduction",
    salaryPerDay: "Salary/Day",
    advanceSalary: "Advance Salary",
    productLoan: "Product Loan",
    previousLoanBalance: "Previous Loan Remaining",
    totalLoan: "Total Loan",
    loanReturn: "Loan Return",
    remainingLoan: "Remaining Loan",
    manualBonus: "Manual Bonus",
    manualDeduction: "Manual Deduction",
    finalSalary: "Final Salary",
    exchangeRate: "Exchange Rate",
    workingDays: "Working Days",
    month: "Month",
    noRecords: "No records yet.",
    exportData: "Export Data",
    importData: "Import Data",
    googleDriveSync: "Google Drive Sync",
    googleClientId: "Google OAuth Client ID",
    driveFolderName: "Google Drive Folder",
    syncNow: "Sync to Google Drive",
    driveSetupHint: "Enter your Google OAuth Client ID in Settings first. The app will create the selected folder and a monthly subfolder automatically.",
    driveSyncSuccess: "Google Drive sync complete.",
    driveSyncMissingClient: "Please enter your Google OAuth Client ID in Settings first.",
    driveSyncFailed: "Google Drive sync failed.",
    autoSyncFailed: "Saved, but Google Drive auto-sync failed. You can sync again from Backup.",
    defaultPassword: "Default staff password: 1234.",
    loginError: "Password is not correct.",
    saved: "Saved.",
    adminPassword: "Admin Password",
    staffOnly: "Staff can enter commission only. Salary and attendance are admin-only.",
    productName: "Product Name",
    price: "Price",
    commissionType: "Commission Type",
    percentage: "Percentage",
    fixed: "Fixed",
    value: "Value",
    active: "Active",
    inactive: "Inactive",
    status: "Status",
    position: "Position",
    username: "Username",
    useMonth: "Payroll Month",
    deduction: "Deduction",
    bonus: "Bonus",
    serviceCommission: "Service Commission",
    productCommission: "Product Commission",
    invoice: "Invoice",
    attendanceCheckIn: "QR Check-In & Out",
    checkIn: "Check In",
    qrCheckIn: "QR Check-In & Out",
    todayQrCode: "Today QR Code",
    checkInTime: "Check-In Time",
    workType: "Work Type",
    fullDay: "Full Day",
    halfDay: "Half Day",
    actualCheckIn: "Actual Check-In",
    lateMinutes: "Late Minutes",
    onTime: "On Time",
    late: "Late",
    checkedIn: "Checked In",
    scanQr: "Scan QR",
    scanIn: "Scan In",
    scanOut: "Scan Out",
    uploadSavedQr: "Upload Saved QR",
    stopScan: "Stop Scan",
    qrCode: "QR Code",
    enterCode: "Enter QR Code",
    submitCheckIn: "Submit Check-In",
    alreadyCheckedIn: "You already checked in today.",
    invalidQrCode: "QR code is not valid for today.",
    cameraNotSupported: "Camera QR scanning is not supported on this browser. Please enter the QR code manually.",
    dayOffRequest: "Day Off Request",
    invoiceHelp: "Invoice amount should be the final invoice total after discount. If entered in Khmer Riel, it is converted to USD using the exchange rate in Settings.",
    overrideNote: "Weekend absence defaults to 3 salary days per absence. Admin can manually change the deduction days when notice and approval reasons change the condition."
  },
  km: {
    appName: "ប្រាក់ខែ និងកម្រៃជើងសារ Beauna",
    tagline: "កត់ត្រាកម្រៃជើងសារប្រចាំថ្ងៃ កាត់ប្រាក់វត្តមាន និងគណនាប្រាក់ខែប្រចាំខែ។",
    login: "ចូលប្រើ",
    role: "តួនាទី",
    admin: "អ្នកគ្រប់គ្រង",
    staff: "បុគ្គលិក",
    password: "លេខសម្ងាត់",
    rememberLogin: "ចងចាំការចូលប្រើ",
    notification: "ការជូនដំណឹង",
    staffName: "បុគ្គលិក",
    language: "ភាសា",
    logout: "ចេញ",
    dashboard: "ទំព័រសរុប",
    commissionEntry: "បញ្ចូលកម្រៃ",
    myHistory: "ប្រវត្តិរបស់ខ្ញុំ",
    staffManagement: "បុគ្គលិក",
    products: "ផលិតផល",
    attendance: "វត្តមាន",
    commissionReview: "ពិនិត្យកម្រៃ",
    payroll: "ប្រាក់ខែ",
    settings: "ការកំណត់",
    backup: "បម្រុងទុក",
    allStaff: "បុគ្គលិកទាំងអស់",
    resetStaffData: "លុបទិន្នន័យបុគ្គលិក",
    resetPanelData: "លុបទិន្នន័យក្នុងផ្ទាំង",
    resetData: "លុបទិន្នន័យ",
    dashboardStaffHint: "ជ្រើសខែ និងបុគ្គលិក ដើម្បីមើលសរុបប្រចាំខែ។",
    date: "កាលបរិច្ឆេទ",
    category: "ប្រភេទ",
    invoiceAmount: "ចំនួនទឹកប្រាក់វិក្កយបត្រ",
    invoiceCurrency: "រូបិយប័ណ្ណវិក្កយបត្រ",
    usdCurrency: "ដុល្លារ",
    khrCurrency: "រៀល",
    originalInvoice: "វិក្កយបត្រដើម",
    quantity: "ចំនួន",
    bodyParts: "ចំនួនផ្នែករាងកាយ",
    invoiceUpload: "ភ្ជាប់វិក្កយបត្រ",
    viewInvoice: "មើលវិក្កយបត្រ",
    close: "បិទ",
    openFile: "ទាញយកឯកសារ",
    notes: "ចំណាំ",
    submit: "ដាក់ស្នើ",
    save: "រក្សាទុក",
    delete: "លុប",
    edit: "កែ",
    cancel: "បោះបង់",
    serviceNormal: "សេវាធម្មតា",
    serviceLaser: "សេវាម៉ាស៊ីនឡាស៊ែរ",
    serviceNurse: "សេវាគិលានុបដ្ឋាយិកា",
    productSale: "លក់ផលិតផល",
    commission: "កម្រៃជើងសារ",
    total: "សរុប",
    baseSalary: "ប្រាក់ខែគោល",
    lateDays: "ចំនួនថ្ងៃយឺត",
    absentNotice: "ឈប់មានជូនដំណឹង",
    absentNoNotice: "ឈប់គ្មានជូនដំណឹង",
    weekendAbsent: "ឈប់ថ្ងៃសៅរ៍/អាទិត្យ",
    approvedLeave: "ច្បាប់ឈប់អនុម័ត",
    dayOffUsed: "ថ្ងៃឈប់បានប្រើ",
    allowedDaysOff: "ថ្ងៃឈប់អនុញ្ញាត",
    weekendDeductionDays: "ចំនួនថ្ងៃកាត់ប្រាក់ចុងសប្ដាហ៍",
    totalDayDeduction: "ចំនួនថ្ងៃកាត់សរុប",
    salaryPerDay: "ប្រាក់ខែ/ថ្ងៃ",
    advanceSalary: "ប្រាក់ខែបើកមុន",
    productLoan: "ជំពាក់ផលិតផល",
    previousLoanBalance: "ប្រាក់កម្ចីនៅសល់ពីខែមុន",
    totalLoan: "ប្រាក់កម្ចីសរុប",
    loanReturn: "សងប្រាក់កម្ចី",
    remainingLoan: "ប្រាក់កម្ចីនៅសល់",
    manualBonus: "ប្រាក់បន្ថែមដោយដៃ",
    manualDeduction: "ប្រាក់កាត់ដោយដៃ",
    finalSalary: "ប្រាក់ខែចុងក្រោយ",
    exchangeRate: "អត្រាប្តូរប្រាក់",
    workingDays: "ថ្ងៃធ្វើការ",
    month: "ខែ",
    noRecords: "មិនទាន់មានទិន្នន័យ។",
    exportData: "នាំចេញទិន្នន័យ",
    importData: "នាំចូលទិន្នន័យ",
    googleDriveSync: "ធ្វើសមកាលកម្ម Google Drive",
    googleClientId: "Google OAuth Client ID",
    driveFolderName: "ថត Google Drive",
    syncNow: "Sync ទៅ Google Drive",
    driveSetupHint: "សូមបញ្ចូល Google OAuth Client ID ក្នុងការកំណត់ជាមុន។ App នឹងបង្កើតថតដែលបានជ្រើស និងថតប្រចាំខែដោយស្វ័យប្រវត្តិ។",
    driveSyncSuccess: "Google Drive sync រួចរាល់។",
    driveSyncMissingClient: "សូមបញ្ចូល Google OAuth Client ID ក្នុងការកំណត់ជាមុន។",
    driveSyncFailed: "Google Drive sync មិនបានជោគជ័យ។",
    autoSyncFailed: "បានរក្សាទុក ប៉ុន្តែ Google Drive auto-sync មិនបានជោគជ័យ។ អ្នកអាច sync ម្តងទៀតពី Backup។",
    defaultPassword: "លេខសម្ងាត់បុគ្គលិកសាកល្បង៖ 1234។",
    loginError: "លេខសម្ងាត់មិនត្រឹមត្រូវ។",
    saved: "បានរក្សាទុក។",
    adminPassword: "លេខសម្ងាត់ Admin",
    staffOnly: "បុគ្គលិកអាចបញ្ចូលកម្រៃជើងសារប៉ុណ្ណោះ។ ប្រាក់ខែ និងវត្តមានសម្រាប់ admin។",
    productName: "ឈ្មោះផលិតផល",
    price: "តម្លៃ",
    commissionType: "ប្រភេទកម្រៃ",
    percentage: "ភាគរយ",
    fixed: "ថេរ",
    value: "តម្លៃ",
    active: "កំពុងប្រើ",
    inactive: "ផ្អាក",
    status: "ស្ថានភាព",
    position: "មុខតំណែង",
    username: "ឈ្មោះចូល",
    useMonth: "ខែប្រាក់ខែ",
    deduction: "កាត់ប្រាក់",
    bonus: "ប្រាក់លើកទឹកចិត្ត",
    serviceCommission: "កម្រៃសេវា",
    productCommission: "កម្រៃផលិតផល",
    invoice: "វិក្កយបត្រ",
    attendanceCheckIn: "ស្កេនចូល/ចេញ",
    checkIn: "ចូលវត្តមាន",
    qrCheckIn: "ស្កេន QR ចូល/ចេញ",
    todayQrCode: "QR Code ថ្ងៃនេះ",
    checkInTime: "ម៉ោងចូលធ្វើការ",
    workType: "ប្រភេទការងារ",
    fullDay: "ពេញមួយថ្ងៃ",
    halfDay: "កន្លះថ្ងៃ",
    actualCheckIn: "ម៉ោងបានស្កេន",
    lateMinutes: "នាទីយឺត",
    onTime: "ទាន់ម៉ោង",
    late: "យឺត",
    checkedIn: "បានចូលវត្តមាន",
    scanQr: "ស្កេន QR",
    scanIn: "ស្កេនចូល",
    scanOut: "ស្កេនចេញ",
    uploadSavedQr: "ផ្ទុក QR ដែលបានរក្សាទុក",
    stopScan: "បញ្ឈប់ស្កេន",
    qrCode: "QR Code",
    enterCode: "បញ្ចូល QR Code",
    submitCheckIn: "ដាក់ស្នើវត្តមាន",
    alreadyCheckedIn: "អ្នកបានចូលវត្តមានថ្ងៃនេះរួចហើយ។",
    invalidQrCode: "QR Code មិនត្រឹមត្រូវសម្រាប់ថ្ងៃនេះ។",
    cameraNotSupported: "Browser នេះមិនអាចស្កេន QR ដោយកាមេរ៉ាបានទេ។ សូមបញ្ចូល QR Code ដោយដៃ។",
    dayOffRequest: "ស្នើសុំថ្ងៃឈប់",
    invoiceHelp: "ចំនួនទឹកប្រាក់វិក្កយបត្រគួរជាចំនួនចុងក្រោយបន្ទាប់ពីបញ្ចុះតម្លៃ។ បើបញ្ចូលជារៀល វានឹងប្តូរទៅដុល្លារតាមអត្រាប្តូរប្រាក់ក្នុងការកំណត់។",
    overrideNote: "ការឈប់ថ្ងៃសៅរ៍/អាទិត្យលំនាំដើមកាត់ 3 ថ្ងៃប្រាក់ខែក្នុង 1 ថ្ងៃឈប់។ Admin អាចកែចំនួនថ្ងៃកាត់ប្រាក់បាន ប្រសិនបើមានការជូនដំណឹង និងហេតុផលអនុម័ត។"
  }
};

const todayIso = () => new Date().toISOString().slice(0, 10);
const monthIso = () => new Date().toISOString().slice(0, 7);
const uid = () => Math.random().toString(36).slice(2, 10);
const money = (value) => usd.format(value || 0);
const plainMoney = (value) => Number(value || 0).toFixed(2);
const toUsd = (amount, currency) => {
  const value = Number(amount) || 0;
  if (currency === "KHR") return value / (Number(state.settings.exchangeRate) || 4100);
  return value;
};

const defaultState = () => ({
  language: "en",
  session: null,
  view: "dashboard",
  dashboardFilters: {
    month: monthIso(),
    staffId: "all"
  },
  settings: {
    exchangeRate: 4100,
    workingDays: 28,
    allowedDaysOff: 2,
    payrollMonth: monthIso(),
    adminPassword: "admin123",
    googleClientId: "",
    driveFolderName: "Beauna Salary Backup"
  },
  staff: [
    { id: "s1", name: "Sophea", username: "sophea", password: "1234", position: "Therapist", baseSalary: 300, checkInTime: "09:00", workType: "fullDay", active: true },
    { id: "s2", name: "Dalin", username: "dalin", password: "1234", position: "Nurse", baseSalary: 360, checkInTime: "09:00", workType: "fullDay", active: true }
  ],
  products: [
    { id: "p1", name: "Serum", price: 25, commissionType: "percentage", commissionValue: 5, active: true },
    { id: "p2", name: "Special Cream", price: 40, commissionType: "fixed", commissionValue: 2, active: true }
  ],
  commissions: [],
  attendance: [],
  checkins: [],
  dayOffRequests: []
});

let state = loadState();
const rememberedLogin = loadRememberedLogin();
if (rememberedLogin?.role === "admin") {
  state.session = { role: "admin" };
  state.view = "dashboard";
} else if (rememberedLogin?.role === "staff") {
  state.session = { role: "staff", staffId: rememberedLogin.staffId };
  state.view = "attendanceCheckIn";
}

const cloud = {
  initialized: false,
  ready: false,
  db: null,
  storage: null,
  unsubscribers: []
};

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
  if (!saved) return defaultState();
  const loaded = { ...defaultState(), ...saved, session: null };
  loaded.commissions = recalculateCommissionRecords(loaded.commissions || [], loaded);
  loaded.checkins = loaded.checkins || [];
  loaded.dayOffRequests = loaded.dayOffRequests || [];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(loaded));
  return loaded;
  } catch {
    return defaultState();
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadRememberedLogin() {
  try {
    return JSON.parse(localStorage.getItem(REMEMBER_KEY)) || null;
  } catch {
    return null;
  }
}

function saveRememberedLogin(session) {
  localStorage.setItem(REMEMBER_KEY, JSON.stringify(session));
}

function clearRememberedLogin() {
  localStorage.removeItem(REMEMBER_KEY);
}

function seenNotices() {
  try {
    return new Set(JSON.parse(localStorage.getItem(SEEN_NOTICES_KEY)) || []);
  } catch {
    return new Set();
  }
}

function markNoticeSeen(id) {
  const seen = seenNotices();
  seen.add(id);
  localStorage.setItem(SEEN_NOTICES_KEY, JSON.stringify([...seen]));
}

async function showBrowserNotice(title, body) {
  if (!("Notification" in window)) return;
  try {
    const permission = Notification.permission === "default" ? await Notification.requestPermission() : Notification.permission;
    if (permission === "granted") new Notification(title, { body });
  } catch (error) {
    console.warn("Browser notification failed.", error);
  }
}

function firebaseAvailable() {
  return Boolean(window.firebase?.apps?.length && firebase.firestore && firebase.storage);
}

function cleanForCloud(value) {
  return JSON.parse(JSON.stringify(value, (_key, item) => (item === undefined ? null : item)));
}

function attendanceDocId(record) {
  return `${record.staffId}_${record.month}`;
}

function checkinDocId(staffId, date) {
  return `${staffId}_${date}`;
}

function dayOffDocId(record) {
  return record.id;
}

function invoiceSource(entry) {
  return entry?.invoiceCloudUrl || entry?.invoiceData || "";
}

function imageSource(value) {
  return value || "";
}

function simpleHash(text) {
  let hash = 0;
  for (let index = 0; index < text.length; index += 1) {
    hash = ((hash << 5) - hash + text.charCodeAt(index)) | 0;
  }
  return Math.abs(hash).toString(36).padStart(6, "0");
}

function attendanceQrSignature(staffId, expiresAt) {
  return simpleHash(`beauna-${staffId}-${expiresAt}`);
}

function createStaffAttendanceQr(staffId) {
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
  return {
    code: `BEAUNA-CHECKIN|${staffId}|${expiresAt}|${attendanceQrSignature(staffId, expiresAt)}`,
    expiresAt
  };
}

function parseAttendanceCode(code) {
  const parts = String(code || "").trim().split("|");
  if (parts.length !== 4 || parts[0] !== "BEAUNA-CHECKIN") return null;
  const [, staffId, expiresAt, signature] = parts;
  return { staffId, expiresAt, signature };
}

function validateAttendanceCode(code, staffId) {
  const parsed = parseAttendanceCode(code);
  if (!parsed || parsed.staffId !== staffId) return { ok: false, reason: "invalid" };
  if (parsed.signature !== attendanceQrSignature(parsed.staffId, parsed.expiresAt)) return { ok: false, reason: "invalid" };
  if (Date.now() > Date.parse(parsed.expiresAt)) return { ok: false, reason: "expired" };
  return { ok: true, parsed };
}

function tableAttendanceCode() {
  return `BEAUNA-TABLE-CHECK|${simpleHash("beauna-table-check-v1")}`;
}

function validateTableAttendanceCode(code) {
  return String(code || "").trim() === tableAttendanceCode();
}

function validateQrForStaff(code, staff) {
  if (staff?.active && validateTableAttendanceCode(code)) return { ok: true, type: "table" };
  const activation = validateAttendanceCode(code, staff?.id);
  if (activation.ok) return { ...activation, type: "activation" };
  return activation;
}

function timeToMinutes(time) {
  const [hour, minute] = String(time || "09:00").split(":").map(Number);
  return (hour || 0) * 60 + (minute || 0);
}

function currentTimeText() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function checkinStatus(staff, timeText) {
  const required = staff?.checkInTime || "09:00";
  const lateMinutes = Math.max(0, timeToMinutes(timeText) - timeToMinutes(required));
  return {
    requiredTime: required,
    lateMinutes,
    status: lateMinutes > 30 ? "late" : "onTime"
  };
}

function staffScheduleText(staff) {
  return `${staff?.checkInTime || "09:00"} - ${staff?.checkOutTime || "18:00"} (${t(staff?.workType || "fullDay")})`;
}

function checkinsForMonth(staffId, month) {
  return (state.checkins || []).filter((item) => item.staffId === staffId && dateInMonth(item.date, month));
}

function syncMonthlyAttendanceFromCheckins(staffId, month) {
  const lateDays = checkinsForMonth(staffId, month).filter((item) => item.status === "late").length;
  const existing = state.attendance.find((item) => item.staffId === staffId && item.month === month);
  const record = existing || {
    staffId,
    month,
    absentNotice: 0,
    absentNoNotice: 0,
    weekendAbsent: 0,
    weekendDeductionDays: 0,
    dayOffUsed: 0,
    approvedLeave: 0,
    previousLoanBalance: loanBalanceFor(staffId, previousMonth(month)),
    advanceSalary: 0,
    productLoan: 0,
    loanReturn: 0,
    manualBonus: 0,
    manualDeduction: 0,
    notes: ""
  };
  record.lateDays = lateDays;
  if (!existing) state.attendance.push(record);
  return record;
}

function initCloudData() {
  if (cloud.initialized || !firebaseAvailable()) return;
  const localCommissions = [...(state.commissions || [])];
  const localAttendance = [...(state.attendance || [])];
  const localCheckins = [...(state.checkins || [])];
  const localDayOffRequests = [...(state.dayOffRequests || [])];
  cloud.initialized = true;
  cloud.ready = true;
  cloud.db = firebase.firestore();
  cloud.storage = firebase.storage();

  cloud.unsubscribers.push(
    cloud.db.collection("staff").onSnapshot((snapshot) => {
      if (snapshot.empty) return;
      state.staff = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      persist();
      render();
    }, console.error),
    cloud.db.collection("products").onSnapshot((snapshot) => {
      if (snapshot.empty) return;
      state.products = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      persist();
      render();
    }, console.error),
    cloud.db.collection("commissions").onSnapshot((snapshot) => {
      if (snapshot.empty) return;
      state.commissions = recalculateCommissionRecords(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
      persist();
      render();
    }, console.error),
    cloud.db.collection("attendance").onSnapshot((snapshot) => {
      if (snapshot.empty) return;
      state.attendance = snapshot.docs.map((doc) => doc.data());
      persist();
      render();
    }, console.error),
    cloud.db.collection("checkins").onSnapshot((snapshot) => {
      if (snapshot.empty) return;
      state.checkins = snapshot.docs.map((doc) => doc.data());
      persist();
      render();
    }, console.error),
    cloud.db.collection("dayOffRequests").onSnapshot((snapshot) => {
      if (snapshot.empty) return;
      const before = state.dayOffRequests || [];
      state.dayOffRequests = snapshot.docs.map((doc) => doc.data());
      if (state.session?.role === "staff") {
        const staffId = state.session.staffId;
        const seen = seenNotices();
        const changed = state.dayOffRequests.find((item) => {
          const old = before.find((previous) => previous.id === item.id);
          return item.staffId === staffId && item.status && item.status !== "Pending" && old?.status !== item.status && !seen.has(`${item.id}-${item.status}`);
        });
        if (changed) showBrowserNotice(t("dayOffRequest"), `${changed.date}: ${changed.status}`);
      }
      persist();
      render();
    }, console.error),
    cloud.db.collection("meta").doc("settings").onSnapshot((doc) => {
      if (!doc.exists) return;
      state.settings = { ...state.settings, ...doc.data() };
      persist();
      render();
    }, console.error)
  );

  setTimeout(() => {
    localCommissions.forEach((record) => saveCommissionToCloud(record).catch(console.error));
    localAttendance.forEach((record) => cloudSet("attendance", attendanceDocId(record), record).catch(console.error));
    localCheckins.forEach((record) => cloudSet("checkins", checkinDocId(record.staffId, record.date), record).catch(console.error));
    localDayOffRequests.forEach((record) => cloudSet("dayOffRequests", dayOffDocId(record), record).catch(console.error));
  }, 1000);
}

async function cloudSet(collection, id, record) {
  if (!cloud.ready) return;
  await cloud.db.collection(collection).doc(id).set(cleanForCloud(record));
}

async function cloudDelete(collection, id) {
  if (!cloud.ready) return;
  await cloud.db.collection(collection).doc(id).delete();
}

async function cloudDeleteStaffData(staffId) {
  if (!cloud.ready) return;
  const batch = cloud.db.batch();
  const commissionDocs = await cloud.db.collection("commissions").where("staffId", "==", staffId).get();
  const attendanceDocs = await cloud.db.collection("attendance").where("staffId", "==", staffId).get();
  const checkinDocs = await cloud.db.collection("checkins").where("staffId", "==", staffId).get();
  const dayOffDocs = await cloud.db.collection("dayOffRequests").where("staffId", "==", staffId).get();
  commissionDocs.forEach((doc) => batch.delete(doc.ref));
  attendanceDocs.forEach((doc) => batch.delete(doc.ref));
  checkinDocs.forEach((doc) => batch.delete(doc.ref));
  dayOffDocs.forEach((doc) => batch.delete(doc.ref));
  await batch.commit();
}

async function cloudDeletePanelData() {
  if (!cloud.ready) return;
  const collections = ["commissions", "attendance", "checkins", "dayOffRequests"];
  for (const collection of collections) {
    const snapshot = await cloud.db.collection(collection).get();
    if (snapshot.empty) continue;
    const batch = cloud.db.batch();
    snapshot.forEach((doc) => batch.delete(doc.ref));
    await batch.commit();
  }
}

async function uploadInvoiceToCloud(entry) {
  if (!cloud.ready || !entry.invoiceData) return "";
  const parts = dataUrlParts(entry.invoiceData);
  if (!parts) return "";
  const safeStaff = (staffName(entry.staffId) || entry.staffId || "staff").replace(/[^\w.-]+/g, "-");
  const safeName = (entry.invoiceName || `invoice-${entry.id}`).replace(/[^\w.-]+/g, "-");
  const path = `invoices/${entry.date.slice(0, 7)}/${safeStaff}/${entry.id}-${safeName}`;
  const ref = cloud.storage.ref(path);
  const metadata = { contentType: parts.mimeType };
  await ref.put(new Blob([parts.bytes], { type: parts.mimeType }), metadata);
  return ref.getDownloadURL();
}

async function saveCommissionToCloud(entry) {
  if (!cloud.ready) return;
  const cloudEntry = { ...entry };
  if (cloudEntry.invoiceData) {
    cloudEntry.invoiceMimeType = dataUrlParts(cloudEntry.invoiceData)?.mimeType || "";
    try {
      cloudEntry.invoiceCloudUrl = await uploadInvoiceToCloud(cloudEntry);
      cloudEntry.invoiceData = "";
    } catch (error) {
      console.warn("Firebase Storage upload failed; saving compressed invoice in Firestore.", error);
    }
  }
  await cloudSet("commissions", cloudEntry.id, cloudEntry);
}

function t(key) {
  return i18n[state.language][key] || i18n.en[key] || key;
}

function setState(patch) {
  state = { ...state, ...patch };
  persist();
  render();
}

function currentStaff() {
  return state.staff.find((person) => person.id === state.session?.staffId);
}

function monthFilter(date) {
  return (date || "").startsWith(state.settings.payrollMonth);
}

function dateInMonth(date, month) {
  return (date || "").startsWith(month);
}

function previousMonth(month) {
  const [year, monthNumber] = String(month || monthIso()).split("-").map(Number);
  const previousYear = monthNumber === 1 ? year - 1 : year;
  const previousNumber = monthNumber === 1 ? 12 : monthNumber - 1;
  return `${previousYear}-${String(previousNumber).padStart(2, "0")}`;
}

function monthFolderName(month) {
  const [year, monthNumber] = String(month || monthIso()).split("-").map(Number);
  const names = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${names[(monthNumber || 1) - 1]} ${year}`;
}

function calculateCommission(entry) {
  const amount = Number(entry.invoiceAmount) || 0;
  const quantity = Number(entry.quantity) || 1;
  const bodyParts = Number(entry.bodyParts) || 1;

  if (entry.category === "serviceNormal") return amount > 10 ? 0.5 : 0;
  if (entry.category === "serviceLaser") {
    if (amount >= 100) return 2;
    if (amount >= 30 && amount < 100) return 1;
    return 0;
  }
  if (entry.category === "serviceNurse") {
    const eligibleBodyParts = Math.min(bodyParts, Math.floor(amount / 100));
    return eligibleBodyParts * 2;
  }
  if (entry.category === "productSale") {
    const product = state.products.find((item) => item.id === entry.productId);
    if (!product) return 0;
    if (product.commissionType === "fixed") return product.commissionValue * quantity;
    return amount * (product.commissionValue / 100);
  }
  return 0;
}

function calculateCommissionForState(entry, sourceState) {
  const amount = Number(entry.invoiceAmount) || 0;
  const quantity = Number(entry.quantity) || 1;
  const bodyParts = Number(entry.bodyParts) || 1;

  if (entry.category === "serviceNormal") return amount > 10 ? 0.5 : 0;
  if (entry.category === "serviceLaser") {
    if (amount >= 100) return 2;
    if (amount >= 30 && amount < 100) return 1;
    return 0;
  }
  if (entry.category === "serviceNurse") {
    const eligibleBodyParts = Math.min(bodyParts, Math.floor(amount / 100));
    return eligibleBodyParts * 2;
  }
  if (entry.category === "productSale") {
    const product = sourceState.products.find((item) => item.id === entry.productId);
    if (!product) return 0;
    if (product.commissionType === "fixed") return product.commissionValue * quantity;
    return amount * (product.commissionValue / 100);
  }
  return 0;
}

function recalculateCommissionRecords(commissions, sourceState = state) {
  return commissions.map((entry) => ({ ...entry, commission: calculateCommissionForState(entry, sourceState) }));
}

function cleanupOrphanRecords() {
  const validStaffIds = new Set((state.staff || []).map((person) => person.id));
  const belongsToStaff = (item) => item?.staffId && validStaffIds.has(item.staffId);
  const before = [
    state.commissions?.length || 0,
    state.attendance?.length || 0,
    state.checkins?.length || 0,
    state.dayOffRequests?.length || 0
  ].join("-");

  state.commissions = (state.commissions || []).filter(belongsToStaff);
  state.attendance = (state.attendance || []).filter(belongsToStaff);
  state.checkins = (state.checkins || []).filter(belongsToStaff);
  state.dayOffRequests = (state.dayOffRequests || []).filter(belongsToStaff);

  const after = [
    state.commissions.length,
    state.attendance.length,
    state.checkins.length,
    state.dayOffRequests.length
  ].join("-");
  return before !== after;
}

function sortCommissionsNewest(rows) {
  return rows
    .map((item, index) => ({ item, index }))
    .sort((left, right) => {
      const dateCompare = String(right.item.date || "").localeCompare(String(left.item.date || ""));
      if (dateCompare) return dateCompare;
      const rightCreated = Date.parse(right.item.createdAt || "") || 0;
      const leftCreated = Date.parse(left.item.createdAt || "") || 0;
      if (rightCreated !== leftCreated) return rightCreated - leftCreated;
      return right.index - left.index;
    })
    .map(({ item }) => item);
}

function refreshSavedCommissions() {
  let changed = false;
  state.commissions.forEach((entry) => {
    const recalculated = calculateCommission(entry);
    if (Number(entry.commission) !== recalculated) {
      entry.commission = recalculated;
      changed = true;
    }
  });
  if (changed) persist();
}

function loanBalanceFor(staffId, month, visited = new Set()) {
  const key = `${staffId}-${month}`;
  if (visited.has(key)) return 0;
  visited.add(key);

  const attendance = state.attendance.find((item) => item.staffId === staffId && item.month === month);
  if (!attendance) return 0;

  const explicitPrevious = Number(attendance.previousLoanBalance);
  const previousBalance = explicitPrevious || loanBalanceFor(staffId, previousMonth(month), visited);
  const totalLoan = previousBalance + (Number(attendance.advanceSalary) || 0) + (Number(attendance.productLoan) || 0);
  return Math.max(0, totalLoan - (Number(attendance.loanReturn) || 0));
}

function payrollFor(staffId, month = state.settings.payrollMonth) {
  const staff = state.staff.find((person) => person.id === staffId);
  const dailySalary = (Number(staff?.baseSalary) || 0) / 30;
  const staffCommissions = state.commissions.filter((item) => item.staffId === staffId && dateInMonth(item.date, month));
  const attendanceRecord = state.attendance.find((item) => item.staffId === staffId && item.month === month);
  const attendance = attendanceRecord || {};
  const serviceCommission = staffCommissions
    .filter((item) => item.category !== "productSale")
    .reduce((sum, item) => sum + Number(item.commission || 0), 0);
  const productCommission = staffCommissions
    .filter((item) => item.category === "productSale")
    .reduce((sum, item) => sum + Number(item.commission || 0), 0);
  const lateAbsentDays = Math.floor((Number(attendance.lateDays) || 0) / 3);
  const lateDeduction = lateAbsentDays * dailySalary;
  const absentDeductionDays =
    (Number(attendance.absentNotice) || 0) * 1.5 +
    (Number(attendance.absentNoNotice) || 0) * 2 +
    Number(attendance.weekendDeductionDays ?? (Number(attendance.weekendAbsent) || 0) * 3);
  const totalDayDeduction = lateAbsentDays + absentDeductionDays;
  const absentDeduction =
    (Number(attendance.absentNotice) || 0) * dailySalary * 1.5 +
    (Number(attendance.absentNoNotice) || 0) * dailySalary * 2 +
    Number(attendance.weekendDeductionDays ?? (Number(attendance.weekendAbsent) || 0) * 3) * dailySalary;
  const usedDayOff = Number(attendance.dayOffUsed) || 0;
  const approvedLeave = Number(attendance.approvedLeave) || 0;
  const unusedDayOff = attendanceRecord ? Math.max(0, Number(state.settings.allowedDaysOff) - usedDayOff - approvedLeave) : 0;
  const noDayOffBonus = unusedDayOff * dailySalary;
  const manualBonus = Number(attendance.manualBonus) || 0;
  const manualDeduction = Number(attendance.manualDeduction) || 0;
  const advanceSalary = Number(attendance.advanceSalary) || 0;
  const productLoan = Number(attendance.productLoan) || 0;
  const previousLoanBalance = attendanceRecord
    ? Number(attendance.previousLoanBalance) || loanBalanceFor(staffId, previousMonth(month))
    : 0;
  const loanReturn = Number(attendance.loanReturn) || 0;
  const totalLoan = previousLoanBalance + advanceSalary + productLoan;
  const loanDeduction = Math.min(loanReturn, totalLoan);
  const remainingLoan = Math.max(0, totalLoan - loanDeduction);
  const deduction = lateDeduction + absentDeduction + manualDeduction + loanDeduction;
  const bonus = noDayOffBonus + manualBonus;
  const finalSalary = (Number(staff?.baseSalary) || 0) + serviceCommission + productCommission + bonus - deduction;

  return { dailySalary, totalDayDeduction, serviceCommission, productCommission, lateDeduction, absentDeduction, advanceSalary, productLoan, previousLoanBalance, loanReturn: loanDeduction, enteredLoanReturn: loanReturn, totalLoan, remainingLoan, deduction, noDayOffBonus, bonus, finalSalary };
}

function appShell(content) {
  if (!state.session) return loginView();
  const isAdmin = state.session.role === "admin";
  const navItems = isAdmin
    ? ["dashboard", "staffManagement", "products", "attendance", "commissionReview", "payroll", "settings", "backup"]
    : ["attendanceCheckIn", "commissionEntry", "myHistory"];
  return `
    <div class="app">
      <header class="topbar">
        <div class="topbar-left">
          <img src="assets/beauna-logo.png" alt="Beauna" />
          <div>
            <strong>${t("appName")}</strong>
            <div class="subtle">${state.session.role === "admin" ? t("admin") : currentStaff()?.name}</div>
          </div>
        </div>
        <div class="topbar-actions">
          <select aria-label="${t("language")}" onchange="changeLanguage(this.value)">
            <option value="en" ${state.language === "en" ? "selected" : ""}>English</option>
            <option value="km" ${state.language === "km" ? "selected" : ""}>ខ្មែរ</option>
          </select>
          <button class="btn ghost" onclick="logout()">${t("logout")}</button>
        </div>
      </header>
      <div class="layout">
        <aside class="sidebar">
          <nav class="nav">
            ${navItems.map((item) => `<button class="${state.view === item ? "active" : ""}" onclick="setView('${item}')">${navIcon(item)} ${t(item)}</button>`).join("")}
          </nav>
        </aside>
        <main class="content">${notificationBanner()}${content}</main>
      </div>
    </div>
  `;
}

function notificationBanner() {
  if (state.session?.role !== "staff") return "";
  const seen = seenNotices();
  const staffId = state.session.staffId;
  const notice = (state.dayOffRequests || [])
    .filter((item) => item.staffId === staffId && item.status && item.status !== "Pending" && !seen.has(`${item.id}-${item.status}`))
    .sort((left, right) => String(right.reviewedAt || right.createdAt || "").localeCompare(String(left.reviewedAt || left.createdAt || "")))[0];
  if (!notice) return "";
  return `
    <div class="app-notice">
      <div><strong>${t("notification")}</strong><br>${t("dayOffRequest")} ${notice.date}: ${notice.status}</div>
      <button class="btn ghost dark" type="button" onclick="dismissNotice('${notice.id}-${notice.status}')">${t("close")}</button>
    </div>
  `;
}

function dismissNotice(id) {
  markNoticeSeen(id);
  render();
}

function navIcon(item) {
  const icons = {
    dashboard: "▦",
    attendanceCheckIn: "◎",
    commissionEntry: "+",
    myHistory: "◷",
    staffManagement: "◉",
    products: "◇",
    attendance: "✓",
    commissionReview: "◎",
    payroll: "$",
    settings: "⚙",
    backup: "⇅"
  };
  return `<span aria-hidden="true">${icons[item] || "•"}</span>`;
}

function loginView() {
  return `
    <div class="login-page">
      <section class="brand-pane">
        <div class="brand-lockup">
          <img src="assets/beauna-logo.png" alt="Beauna" />
          <h1>Beauna Center</h1>
          <p>Salary & Commission</p>
        </div>
      </section>
      <section class="login-panel">
        <form class="panel stack" onsubmit="login(event)">
          <div class="logo-row">
            <img src="assets/beauna-logo.png" alt="Beauna" />
            <div>
              <h2>${t("login")}</h2>
            </div>
          </div>
          <label>${t("language")}
            <select onchange="changeLanguage(this.value)">
              <option value="en" ${state.language === "en" ? "selected" : ""}>English</option>
              <option value="km" ${state.language === "km" ? "selected" : ""}>ខ្មែរ</option>
            </select>
          </label>
          <label>${t("role")}
            <select id="loginRole" onchange="updateLoginRole()">
              <option value="staff">${t("staff")}</option>
              <option value="admin">${t("admin")}</option>
            </select>
          </label>
          <label data-login-staff>${t("staffName")}
            <select id="loginStaff">
              ${state.staff.map((person) => `<option value="${person.id}">${person.name}</option>`).join("")}
            </select>
          </label>
          <label>${t("password")}
            <input id="loginPassword" type="password" required />
          </label>
          <label class="inline-check"><input id="rememberLogin" type="checkbox" /> ${t("rememberLogin")}</label>
          <button class="btn primary" type="submit">${t("login")}</button>
        </form>
      </section>
    </div>
  `;
}

function page(title, subtitle, body) {
  return `
    <div class="page-title">
      <div>
        <h1>${title}</h1>
        ${subtitle ? `<div class="subtle">${subtitle}</div>` : ""}
      </div>
    </div>
    ${body}
  `;
}

function dashboardView() {
  const filters = state.dashboardFilters || { month: state.settings.payrollMonth, staffId: "all" };
  const selectedMonth = filters.month || state.settings.payrollMonth;
  const selectedStaffId = filters.staffId || "all";
  const selectedStaff = selectedStaffId === "all" ? state.staff.filter((person) => person.active) : state.staff.filter((person) => person.id === selectedStaffId);
  const selectedStaffIds = selectedStaff.map((person) => person.id);
  const monthCommissions = state.commissions.filter((item) => dateInMonth(item.date, selectedMonth) && selectedStaffIds.includes(item.staffId));
  const totalCom = monthCommissions.reduce((sum, item) => sum + Number(item.commission || 0), 0);
  const totalSales = monthCommissions.reduce((sum, item) => sum + Number(item.invoiceAmount || 0), 0);
  const payrollRows = selectedStaff.map((person) => ({ staff: person, payroll: payrollFor(person.id, selectedMonth) }));
  const totalPayroll = payrollRows.reduce((sum, item) => sum + item.payroll.finalSalary, 0);
  const totalRemainingLoan = payrollRows.reduce((sum, item) => sum + item.payroll.remainingLoan, 0);
  const totalDayDeduction = payrollRows.reduce((sum, item) => sum + item.payroll.totalDayDeduction, 0);
  return page(t("dashboard"), t("dashboardStaffHint"), `
    <section class="section">
      <form class="form-grid two" onsubmit="return false">
        <label>${t("month")}<input name="month" type="month" value="${selectedMonth}" required onchange="updateDashboardFilters()" /></label>
        <label>${t("staffName")}
          <select name="staffId" onchange="updateDashboardFilters()">
            <option value="all" ${selectedStaffId === "all" ? "selected" : ""}>${t("allStaff")}</option>
            ${state.staff.map((person) => `<option value="${person.id}" ${selectedStaffId === person.id ? "selected" : ""}>${person.name}</option>`).join("")}
          </select>
        </label>
      </form>
    </section>
    <section class="metric-grid">
      ${metric(t("total"), money(totalSales, state), t("invoiceAmount"))}
      ${metric(t("commission"), money(totalCom, state), t("commission"))}
      ${metric(t("finalSalary"), money(totalPayroll, state), t("payroll"))}
      ${metric(t("remainingLoan"), money(totalRemainingLoan, state), `${t("totalDayDeduction")}: ${totalDayDeduction}`)}
    </section>
    <section class="section">
      <div class="section-title"><h2>${t("payroll")}</h2></div>
      ${dashboardStaffTable(payrollRows)}
    </section>
    <section class="section">
      <div class="section-title"><h2>${t("commissionReview")}</h2></div>
      ${commissionTable(sortCommissionsNewest(monthCommissions).slice(0, 8))}
    </section>
  `);
}

function dashboardStaffTable(rows) {
  if (!rows.length) return `<div class="empty">${t("noRecords")}</div>`;
  return `
    <div class="table-wrap"><table>
      <thead><tr><th>${t("staffName")}</th><th>${t("invoiceAmount")}</th><th>${t("serviceCommission")}</th><th>${t("productCommission")}</th><th>${t("bonus")}</th><th>${t("totalDayDeduction")}</th><th>${t("deduction")}</th><th>${t("remainingLoan")}</th><th>${t("finalSalary")}</th></tr></thead>
      <tbody>${rows.map(({ staff, payroll }) => {
        const staffSales = state.commissions.filter((item) => item.staffId === staff.id && dateInMonth(item.date, state.dashboardFilters?.month || state.settings.payrollMonth)).reduce((sum, item) => sum + Number(item.invoiceAmount || 0), 0);
        return `<tr><td>${staff.name}</td><td>${money(staffSales, state)}</td><td>${money(payroll.serviceCommission, state)}</td><td>${money(payroll.productCommission, state)}</td><td>${money(payroll.bonus, state)}</td><td>${payroll.totalDayDeduction}</td><td>${money(payroll.deduction, state)}</td><td>${money(payroll.remainingLoan, state)}</td><td><strong>${money(payroll.finalSalary, state)}</strong></td></tr>`;
      }).join("")}</tbody>
    </table></div>`;
}

function metric(label, value, hint) {
  return `<div class="metric"><span class="subtle">${label}</span><strong>${value}</strong><span class="subtle">${hint}</span></div>`;
}

function commissionEntryView() {
  const staff = currentStaff();
  return page(t("commissionEntry"), staff?.name || "", `
    <section class="section">
      <form class="form-grid two" data-form="commission-entry" onsubmit="submitCommission(event)">
        <label>${t("date")}<input name="date" type="date" value="${todayIso()}" required /></label>
        <label>${t("category")}
          <select name="category" required onchange="updateCommissionFields(this.form)">
            <option value="serviceNormal">${t("serviceNormal")}</option>
            <option value="serviceLaser">${t("serviceLaser")}</option>
            <option value="serviceNurse">${t("serviceNurse")}</option>
            <option value="productSale">${t("productSale")}</option>
          </select>
        </label>
        <label>${t("invoiceAmount")}<input name="invoiceAmount" type="number" min="0" step="0.01" required /></label>
        <label>${t("invoiceCurrency")}
          <select name="invoiceCurrency" required>
            <option value="USD">${t("usdCurrency")}</option>
            <option value="KHR">${t("khrCurrency")}</option>
          </select>
        </label>
        <label>${t("quantity")}<input name="quantity" type="number" min="1" step="1" value="1" /></label>
        <label data-field="bodyParts">${t("bodyParts")}<input name="bodyParts" type="number" min="1" step="1" value="1" /></label>
        <label data-field="productId">${t("products")}
          <select name="productId">
            ${state.products.filter((item) => item.active).map((item) => `<option value="${item.id}">${item.name}</option>`).join("")}
          </select>
        </label>
        <label>${t("invoiceUpload")}<input name="invoiceFile" type="file" accept="image/*,.pdf" /></label>
        <label>${t("notes")}<textarea name="notes"></textarea></label>
        <button class="btn primary" type="submit">${t("submit")}</button>
      </form>
      <p class="footer-note">${t("invoiceHelp")} Uploaded images are compressed near 150 KB for readable backup. ${t("serviceNormal")}: > $10 = $0.50. ${t("serviceLaser")}: $30-$99.99 = $1, $100+ = $2. ${t("serviceNurse")}: $2/body part, limited by each full $100 of invoice.</p>
    </section>
  `);
}

function myHistoryView() {
  const entries = sortCommissionsNewest(state.commissions.filter((item) => item.staffId === state.session.staffId));
  return page(t("myHistory"), t("staffOnly"), `<section class="section">${commissionTable(entries)}</section>`);
}

function attendanceCheckInView() {
  const staff = currentStaff();
  const today = todayIso();
  const existing = (state.checkins || []).find((item) => item.staffId === staff?.id && item.date === today);
  const dayStatus = existing?.actualCheckOut ? `${t("actualCheckIn")}: ${existing.checkInTime} / Check-Out: ${existing.actualCheckOut}` : existing ? `${t("actualCheckIn")}: ${existing.checkInTime}` : t("scanQr");
  const isDone = Boolean(existing?.actualCheckOut);
  const staffDayOffRequests = (state.dayOffRequests || []).filter((item) => item.staffId === staff?.id);
  return page(t("qrCheckIn"), staff?.name || "", `
    <section class="section stack checkio-panel">
      <div class="metric-grid compact checkio-status">
        ${metric("Schedule", staffScheduleText(staff), t(staff?.workType || "fullDay"))}
        ${metric(t("status"), existing ? t(existing.status) : "-", dayStatus)}
      </div>
      <div class="qr-scanner" id="qrScanner" hidden>
        <video id="qrVideo" playsinline></video>
      </div>
      <form class="stack" onsubmit="return false">
        <input id="qrCameraCapture" class="qr-camera-input" type="file" accept="image/*" capture="environment" onchange="readCameraQr(this)" />
        <div class="checkio-actions">
          <label class="qr-upload-card checkio-tile">${t("uploadSavedQr")}<input name="qrImage" type="file" accept="image/*" onchange="readUploadedQr(this)" /></label>
          <button class="btn primary checkio-btn" type="button" onclick="handleQrAction('in')">${t("scanIn")}</button>
          <button class="btn pink checkio-btn" type="button" onclick="handleQrAction('out')">${t("scanOut")}</button>
        </div>
        <div id="qrUploadStatus" class="subtle qr-upload-status"></div>
      </form>
    </section>
    <section class="section stack dayoff-panel">
      <div class="section-title"><h2>${t("dayOffRequest")}</h2></div>
      <form class="form-grid two" onsubmit="submitDayOffRequest(event)">
        <label>${t("date")}<input name="date" type="date" value="${today}" required /></label>
        <label>${t("notes")}<textarea class="dayoff-note" name="notes" required></textarea></label>
        <button class="btn primary" type="submit">${t("submit")}</button>
      </form>
      ${dayOffRequestTable(staffDayOffRequests)}
    </section>
    <section class="section">
      <div class="section-title"><h2>${t("myHistory")}</h2></div>
      ${checkinTable(checkinsForMonth(staff?.id, monthIso()))}
    </section>
  `);
}

function staffView() {
  return page(t("staffManagement"), "", `
    <section class="section">
      <form class="form-grid three" onsubmit="saveStaff(event)">
        <input type="hidden" name="id" />
        <label>English Name<input name="name" required /></label>
        <label>Khmer Name<input name="khmerName" /></label>
        <label>${t("username")}<input name="username" required /></label>
        <label>${t("password")}<input name="password" required /></label>
        <label>${t("position")}<input name="position" /></label>
        <label>Staff ID Number<input name="idNumber" /></label>
        <label>Birthday<input name="birthday" type="date" /></label>
        <label>Phone Number<input name="phone" type="tel" /></label>
        <label>${t("baseSalary")}<input name="baseSalary" type="number" min="0" step="0.01" required /></label>
        <label>Staff ID Upload<input name="idPhotoFile" type="file" accept="image/*" onchange="readStaffIdPhoto(this)" /></label>
        <input type="hidden" name="idPhotoData" />
        <label>${t("checkInTime")}<input name="checkInTime" type="time" value="09:00" required /></label>
        <label>Check-Out Time<input name="checkOutTime" type="time" value="18:00" required /></label>
        <label>${t("workType")}
          <select name="workType"><option value="fullDay">${t("fullDay")}</option><option value="halfDay">${t("halfDay")}</option></select>
        </label>
        <div class="notice">${t("status")}: New staff becomes active automatically after scanning their assigned QR code.</div>
        <button class="btn primary" type="submit">${t("save")}</button>
      </form>
    </section>
    <section class="section">${staffTable()}</section>
  `);
}

function staffTable() {
  if (!state.staff.length) return `<div class="empty">${t("noRecords")}</div>`;
  return `
    <div class="table-wrap"><table class="staff-table">
      <thead><tr><th>${t("staffName")}</th><th>ID</th><th>Birthday</th><th>Phone</th><th>${t("username")}</th><th>${t("position")}</th><th>${t("baseSalary")}</th><th>Schedule</th><th>${t("status")}</th><th></th></tr></thead>
      <tbody>${state.staff.map((person) => `
        <tr>
          <td>${person.name}${person.khmerName ? ` / <span class="subtle">${person.khmerName}</span>` : ""}</td><td>${person.idNumber || ""}</td><td>${person.birthday || ""}</td><td>${person.phone || ""}</td><td>${person.username}</td><td>${person.position || ""}</td><td>${money(person.baseSalary, state)}</td><td>${staffScheduleText(person)}</td>
          <td><span class="pill ${person.active ? "green" : "warn"}">${person.active ? t("active") : t("inactive")}</span></td>
          <td class="actions"><button class="btn" onclick="editStaff('${person.id}')">${t("edit")}</button><button class="btn pink" onclick="generateStaffQr('${person.id}')">${t("qrCode")}</button><button class="btn danger" onclick="deleteStaff('${person.id}')">${t("delete")}</button></td>
        </tr>`).join("")}
      </tbody>
    </table></div>`;
}

function productsView() {
  return page(t("products"), "", `
    <section class="section">
      <form class="form-grid three" onsubmit="saveProduct(event)">
        <input type="hidden" name="id" />
        <label>${t("productName")}<input name="name" required /></label>
        <label>${t("price")}<input name="price" type="number" min="0" step="0.01" required /></label>
        <label>${t("commissionType")}<select name="commissionType"><option value="percentage">${t("percentage")}</option><option value="fixed">${t("fixed")}</option></select></label>
        <label>${t("value")}<input name="commissionValue" type="number" min="0" step="0.01" required /></label>
        <label>${t("status")}<select name="active"><option value="true">${t("active")}</option><option value="false">${t("inactive")}</option></select></label>
        <button class="btn primary" type="submit">${t("save")}</button>
      </form>
    </section>
    <section class="section">${productTable()}</section>
  `);
}

function productTable() {
  if (!state.products.length) return `<div class="empty">${t("noRecords")}</div>`;
  return `
    <div class="table-wrap"><table>
      <thead><tr><th>${t("productName")}</th><th>${t("price")}</th><th>${t("commissionType")}</th><th>${t("value")}</th><th>${t("status")}</th><th></th></tr></thead>
      <tbody>${state.products.map((item) => `
        <tr>
          <td>${item.name}</td><td>${money(item.price, state)}</td><td>${t(item.commissionType)}</td><td>${item.commissionType === "percentage" ? `${item.commissionValue}%` : money(item.commissionValue, state)}</td>
          <td><span class="pill ${item.active ? "green" : "warn"}">${item.active ? t("active") : t("inactive")}</span></td>
          <td class="actions"><button class="btn" onclick="editProduct('${item.id}')">${t("edit")}</button><button class="btn danger" onclick="deleteProduct('${item.id}')">${t("delete")}</button></td>
        </tr>`).join("")}
      </tbody>
    </table></div>`;
}

function attendanceView() {
  const tableCode = tableAttendanceCode();
  const tableQrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(tableCode)}`;
  return page(t("attendance"), t("overrideNote"), `
    <section class="section qr-admin print-card">
      <div>
        <div class="section-title"><h2>Staff Table QR</h2></div>
        <p class="subtle">Print this QR and place it on the staff table. Active staff scan it to check in, then scan again to check out.</p>
        <div class="qr-code-text">${tableCode}</div>
        <div class="actions no-print"><button class="btn primary" type="button" onclick="window.print()">Print QR</button></div>
      </div>
      <img class="qr-code print-qr" src="${tableQrUrl}" alt="Staff table QR" />
    </section>
    <section class="section stack">
      <div class="notice">For new staff activation, create each staff QR from Staff Management. Activation QR works for 1 hour only. After activation, staff use the printed table QR for daily check-in and check-out.</div>
    </section>
    <section class="section">
      <form class="form-grid three" data-form="attendance" onsubmit="saveAttendance(event)">
        <label>${t("month")}<input name="month" type="month" value="${state.settings.payrollMonth}" required onchange="syncAttendanceForm(this.form)" /></label>
        <label>${t("staffName")}<select name="staffId" onchange="syncAttendanceForm(this.form)">${state.staff.map((person) => `<option value="${person.id}">${person.name}</option>`).join("")}</select></label>
        <label>${t("lateDays")}<input name="lateDays" type="number" min="0" step="1" value="0" /></label>
        <label>${t("absentNotice")}<input name="absentNotice" type="number" min="0" step="0.5" value="0" /></label>
        <label>${t("absentNoNotice")}<input name="absentNoNotice" type="number" min="0" step="0.5" value="0" /></label>
        <label>${t("weekendAbsent")}<input name="weekendAbsent" type="number" min="0" step="0.5" value="0" oninput="syncWeekendDeduction(this.form)" /></label>
        <label>${t("weekendDeductionDays")}<input name="weekendDeductionDays" type="number" min="0" step="0.5" value="0" /></label>
        <label>${t("dayOffUsed")}<input name="dayOffUsed" type="number" min="0" step="1" value="0" /></label>
        <label>${t("approvedLeave")}<input name="approvedLeave" type="number" min="0" step="1" value="0" /></label>
        <label>${t("previousLoanBalance")}<input name="previousLoanBalance" type="number" min="0" step="0.01" value="0" /></label>
        <label>${t("advanceSalary")}<input name="advanceSalary" type="number" min="0" step="0.01" value="0" /></label>
        <label>${t("productLoan")}<input name="productLoan" type="number" min="0" step="0.01" value="0" /></label>
        <label>${t("loanReturn")}<input name="loanReturn" type="number" min="0" step="0.01" value="0" /></label>
        <label>${t("manualBonus")}<input name="manualBonus" type="number" min="0" step="0.01" value="0" /></label>
        <label>${t("manualDeduction")}<input name="manualDeduction" type="number" min="0" step="0.01" value="0" /></label>
        <label>${t("notes")}<textarea name="notes"></textarea></label>
        <button class="btn primary" type="submit">${t("save")}</button>
      </form>
    </section>
    <section class="section">
      <div class="section-title"><h2>${t("qrCheckIn")}</h2></div>
      ${checkinTable((state.checkins || []).filter((item) => dateInMonth(item.date, state.settings.payrollMonth)), true)}
    </section>
    <section class="section">
      <div class="section-title"><h2>${t("dayOffRequest")}</h2></div>
      ${dayOffRequestTable((state.dayOffRequests || []).filter((item) => dateInMonth(item.date, state.settings.payrollMonth)), true)}
    </section>
    <section class="section">${attendanceTable()}</section>
  `);
}

function dayOffRequestTable(rows, admin = false) {
  const sorted = [...(rows || [])].sort((left, right) => String(right.createdAt || "").localeCompare(String(left.createdAt || "")));
  if (!sorted.length) return `<div class="empty">${t("noRecords")}</div>`;
  return `
    <div class="table-wrap"><table>
      <thead><tr><th>${t("date")}</th>${admin ? `<th>${t("staffName")}</th>` : ""}<th>${t("notes")}</th><th>${t("status")}</th>${admin ? "<th>Action</th>" : ""}</tr></thead>
      <tbody>${sorted.map((item) => `
        <tr>
          <td>${item.date}</td>${admin ? `<td>${staffName(item.staffId)}</td>` : ""}
          <td>${item.notes || ""}</td><td><span class="pill ${item.status === "Approved" ? "green" : item.status === "Declined" ? "warn" : "pink"}">${item.status || "Pending"}</span></td>
          ${admin ? `<td class="actions"><button class="btn primary" type="button" onclick="updateDayOffRequestStatus('${item.id}', 'Approved')">Approve</button><button class="btn danger" type="button" onclick="updateDayOffRequestStatus('${item.id}', 'Declined')">Decline</button></td>` : ""}
        </tr>`).join("")}</tbody>
    </table></div>`;
}

function checkinTable(rows, admin = false) {
  const sorted = [...(rows || [])].sort((left, right) => {
    const dateCompare = String(right.date || "").localeCompare(String(left.date || ""));
    if (dateCompare) return dateCompare;
    return String(right.createdAt || "").localeCompare(String(left.createdAt || ""));
  });
  if (!sorted.length) return `<div class="empty">${t("noRecords")}</div>`;
  return `
    <div class="table-wrap"><table>
      <thead><tr><th>${t("date")}</th>${admin ? `<th>${t("staffName")}</th>` : ""}<th>${t("checkInTime")}</th><th>Required Out</th><th>${t("actualCheckIn")}</th><th>Actual Out</th><th>${t("workType")}</th><th>${t("lateMinutes")}</th><th>${t("status")}</th></tr></thead>
      <tbody>${sorted.map((item) => `
        <tr>
          <td>${item.date}</td>${admin ? `<td>${staffName(item.staffId)}</td>` : ""}
          <td>${item.requiredTime || ""}</td><td>${item.checkOutTime || ""}</td><td>${item.checkInTime || ""}</td><td>${item.actualCheckOut || ""}</td><td>${t(item.workType || "fullDay")}</td><td>${item.lateMinutes || 0}</td>
          <td><span class="pill ${item.status === "late" ? "warn" : "green"}">${t(item.status || "onTime")}</span></td>
        </tr>`).join("")}</tbody>
    </table></div>`;
}

function attendanceTable() {
  const rows = state.attendance.filter((item) => item.month === state.settings.payrollMonth);
  if (!rows.length) return `<div class="empty">${t("noRecords")}</div>`;
  return `
    <div class="table-wrap"><table>
      <thead><tr><th>${t("staffName")}</th><th>${t("lateDays")}</th><th>${t("absentNotice")}</th><th>${t("absentNoNotice")}</th><th>${t("weekendAbsent")}</th><th>${t("weekendDeductionDays")}</th><th>${t("dayOffUsed")}</th><th>${t("previousLoanBalance")}</th><th>${t("advanceSalary")}</th><th>${t("productLoan")}</th><th>${t("loanReturn")}</th><th>${t("manualBonus")}</th><th>${t("manualDeduction")}</th></tr></thead>
      <tbody>${rows.map((row) => `<tr><td>${staffName(row.staffId)}</td><td>${row.lateDays || 0}</td><td>${row.absentNotice || 0}</td><td>${row.absentNoNotice || 0}</td><td>${row.weekendAbsent || 0}</td><td>${row.weekendDeductionDays ?? (Number(row.weekendAbsent || 0) * 3)}</td><td>${row.dayOffUsed || 0}</td><td>${money(row.previousLoanBalance || loanBalanceFor(row.staffId, previousMonth(row.month)), state)}</td><td>${money(row.advanceSalary || 0, state)}</td><td>${money(row.productLoan || 0, state)}</td><td>${money(row.loanReturn || 0, state)}</td><td>${money(row.manualBonus || 0, state)}</td><td>${money(row.manualDeduction || 0, state)}</td></tr>`).join("")}</tbody>
    </table></div>`;
}

function commissionReviewView() {
  const rows = sortCommissionsNewest(state.commissions.filter((item) => monthFilter(item.date)));
  return page(t("commissionReview"), state.settings.payrollMonth, `<section class="section">${commissionTable(rows, true)}</section>`);
}

function payrollView() {
  const rows = state.staff.filter((person) => person.active).map((person) => ({ staff: person, payroll: payrollFor(person.id) }));
  return page(t("payroll"), state.settings.payrollMonth, `
    <section class="section">
      <div class="table-wrap"><table>
        <thead><tr><th>${t("staffName")}</th><th>${t("baseSalary")}</th><th>${t("salaryPerDay")}</th><th>${t("serviceCommission")}</th><th>${t("productCommission")}</th><th>${t("bonus")}</th><th>${t("totalDayDeduction")}</th><th>${t("previousLoanBalance")}</th><th>${t("advanceSalary")}</th><th>${t("productLoan")}</th><th>${t("totalLoan")}</th><th>${t("loanReturn")}</th><th>${t("remainingLoan")}</th><th>${t("deduction")}</th><th>${t("finalSalary")}</th></tr></thead>
        <tbody>${rows.map(({ staff, payroll }) => `
          <tr>
            <td>${staff.name}</td><td>${money(staff.baseSalary, state)}</td><td>${money(payroll.dailySalary, state)}</td><td>${money(payroll.serviceCommission, state)}</td><td>${money(payroll.productCommission, state)}</td>
            <td>${money(payroll.bonus, state)}</td><td>${payroll.totalDayDeduction}</td><td>${money(payroll.previousLoanBalance, state)}</td><td>${money(payroll.advanceSalary, state)}</td><td>${money(payroll.productLoan, state)}</td><td>${money(payroll.totalLoan, state)}</td><td>${money(payroll.loanReturn, state)}</td><td>${money(payroll.remainingLoan, state)}</td><td>${money(payroll.deduction, state)}</td><td><strong>${money(payroll.finalSalary, state)}</strong></td>
          </tr>`).join("")}</tbody>
      </table></div>
    </section>
  `);
}

function settingsView() {
  return page(t("settings"), "", `
    <section class="section">
      <form class="form-grid three" onsubmit="saveSettings(event)">
        <label>${t("useMonth")}<input name="payrollMonth" type="month" value="${state.settings.payrollMonth}" required /></label>
        <label>${t("exchangeRate")}<input name="exchangeRate" type="number" min="1" step="1" value="${state.settings.exchangeRate}" required /></label>
        <label>${t("workingDays")}<input name="workingDays" type="number" min="1" step="1" value="${state.settings.workingDays}" required /></label>
        <label>${t("allowedDaysOff")}<input name="allowedDaysOff" type="number" min="0" step="1" value="${state.settings.allowedDaysOff}" required /></label>
        <label>${t("adminPassword")}<input name="adminPassword" type="password" value="${state.settings.adminPassword || "admin123"}" required /></label>
        <label>${t("googleClientId")}<input name="googleClientId" value="${state.settings.googleClientId || ""}" placeholder="1234567890-abc.apps.googleusercontent.com" /></label>
        <label>${t("driveFolderName")}<input name="driveFolderName" value="${state.settings.driveFolderName || "Beauna Salary Backup"}" required /></label>
        <button class="btn primary" type="submit">${t("save")}</button>
      </form>
    </section>
    <section class="section stack">
      <div class="section-title"><h2>${t("resetStaffData")}</h2></div>
      <form class="form-grid three" onsubmit="resetStaffData(event)">
        <label>${t("staffName")}
          <select name="staffId" required>
            ${state.staff.map((person) => `<option value="${person.id}">${person.name}</option>`).join("")}
          </select>
        </label>
        <button class="btn danger" type="submit">${t("resetData")}</button>
      </form>
      <div class="alert">${t("resetStaffData")}: ${t("commissionReview")}, ${t("attendance")}, ${t("payroll")}.</div>
      <div class="actions">
        <button class="btn danger" type="button" onclick="resetPanelData()">${t("resetPanelData")}</button>
      </div>
    </section>
    <section class="section stack">
      <div class="notice">Late more than 30 minutes = 1 late day. 3 late days = 1 absent day, deduct 1 day salary.</div>
      <div class="alert">Absent with notice = 1.5 days. Without notice = 2 days. Weekend default = 3 days, with admin manual adjustment available.</div>
    </section>
  `);
}

function backupView() {
  return page(t("backup"), t("driveSetupHint"), `
    <section class="section stack">
      <div class="actions">
        <button class="btn primary" onclick="exportData()">${t("exportData")}</button>
        <label class="btn pink">${t("importData")}<input type="file" accept="application/json" onchange="importData(event)" hidden /></label>
        <button class="btn primary" onclick="syncToGoogleDrive()">${t("syncNow")}</button>
      </div>
      <p class="subtle">${t("googleDriveSync")}: ${state.settings.driveFolderName || "Beauna Salary Backup"} / ${monthFolderName(state.settings.payrollMonth)} / ${t("staffName")}</p>
      <p class="subtle">Google Drive backup creates one staff folder per month and stores monthly data, Excel reports, and uploaded invoice photos.</p>
    </section>
  `);
}

function commissionTable(rows, admin = false) {
  if (!rows.length) return `<div class="empty">${t("noRecords")}</div>`;
  return `
    <div class="table-wrap"><table>
      <thead><tr><th>${t("date")}</th>${admin ? `<th>${t("staffName")}</th>` : ""}<th>${t("category")}</th><th>${t("invoiceAmount")}</th><th>${t("commission")}</th><th>${t("invoice")}</th><th>${t("notes")}</th></tr></thead>
      <tbody>${rows.map((item) => `
        <tr>
          <td>${item.date}</td>${admin ? `<td>${staffName(item.staffId)}</td>` : ""}
          <td><span class="pill ${item.category === "productSale" ? "pink" : "green"}">${t(item.category)}</span></td>
          <td>${money(item.invoiceAmount, state)}</td><td><strong>${money(item.commission, state)}</strong></td>
          <td>${invoiceSource(item) ? `<button class="invoice-preview" type="button" onclick="showInvoice('${item.id}')">${item.invoiceName || t("viewInvoice")}</button>` : ""}</td>
          <td>${item.notes || ""}</td>
        </tr>`).join("")}</tbody>
    </table></div>`;
}

function staffName(id) {
  return state.staff.find((person) => person.id === id)?.name || "";
}

function showInvoice(id) {
  const entry = state.commissions.find((item) => item.id === id);
  const source = invoiceSource(entry);
  if (!source) return;
  const isImage = source.startsWith("data:image/") || entry.invoiceMimeType?.startsWith("image/") || /\.(png|jpe?g|webp|gif)(\?|$)/i.test(entry.invoiceName || source);
  const body = isImage
    ? `<img class="invoice-modal-media" src="${source}" alt="${entry.invoiceName || t("invoice")}" />`
    : `<iframe class="invoice-modal-frame" src="${source}" title="${entry.invoiceName || t("invoice")}"></iframe>`;
  const modal = document.createElement("div");
  modal.className = "invoice-modal";
  modal.innerHTML = `
    <div class="invoice-modal-panel">
      <div class="invoice-modal-header">
        <strong>${entry.invoiceName || t("invoice")}</strong>
        <button class="btn ghost dark" type="button" onclick="closeInvoice()">${t("close")}</button>
      </div>
      <div class="invoice-modal-body">${body}</div>
      <div class="actions">
        <a class="btn primary" href="${source}" download="${entry.invoiceName || "invoice"}" target="_blank" rel="noreferrer">${t("openFile")}</a>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function closeInvoice() {
  document.querySelector(".invoice-modal")?.remove();
}

function showQrModal(staff) {
  const qr = createStaffAttendanceQr(staff.id);
  staff.attendanceQrCode = qr.code;
  staff.attendanceQrExpiresAt = qr.expiresAt;
  persist();
  cloudSet("staff", staff.id, staff).catch(console.error);
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(qr.code)}`;
  const modal = document.createElement("div");
  modal.className = "invoice-modal";
  modal.innerHTML = `
    <div class="invoice-modal-panel qr-panel">
      <div class="invoice-modal-header">
        <strong>${staff.name} - ${t("qrCode")}</strong>
        <button class="btn ghost dark" type="button" onclick="closeInvoice()">${t("close")}</button>
      </div>
      <div class="qr-modal-body">
        <img class="qr-code" src="${qrUrl}" alt="${staff.name} QR" />
        <div class="stack">
          <div><strong>Valid Until</strong><br>${new Date(qr.expiresAt).toLocaleString()}</div>
          <div class="qr-code-text">${qr.code}</div>
          <button class="btn primary" type="button" onclick="navigator.clipboard?.writeText('${qr.code}')">${t("qrCode")}</button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
}

function generateStaffQr(staffId) {
  const staff = state.staff.find((person) => person.id === staffId);
  if (!staff) return;
  showQrModal(staff);
}

function normalizeOcrText(text) {
  return String(text || "")
    .replace(/[ \t]+/g, " ")
    .replace(/[«‹]/g, "<")
    .replace(/[Ｏ]/g, "0")
    .toUpperCase();
}

function formatMrzDate(value) {
  if (!/^\d{6}$/.test(value || "")) return "";
  const yy = Number(value.slice(0, 2));
  const mm = Number(value.slice(2, 4));
  const dd = Number(value.slice(4, 6));
  if (mm < 1 || mm > 12 || dd < 1 || dd > 31) return "";
  const currentYY = Number(String(new Date().getFullYear()).slice(2));
  const year = yy > currentYY ? 1900 + yy : 2000 + yy;
  return `${year}-${value.slice(2, 4)}-${value.slice(4, 6)}`;
}

function parseCambodiaIdText(text) {
  const normalized = normalizeOcrText(text);
  const compactLines = normalized.split(/\n+/).map((line) => line.replace(/\s+/g, "")).filter(Boolean);
  const mrzIndex = compactLines.findIndex((line) => /[I1]DKHM/.test(line));
  const mrzLine1 = mrzIndex >= 0 ? compactLines[mrzIndex] : "";
  const mrzLine2 = mrzIndex >= 0 ? compactLines[mrzIndex + 1] || "" : "";
  const mrzLine3 = mrzIndex >= 0 ? compactLines[mrzIndex + 2] || "" : "";
  const idFromMrz = mrzLine1.match(/[I1]DKHM(\d{8,10})/)?.[1]?.slice(0, 9) || "";
  const idFromText = normalized.match(/\b0\d{8}\b/)?.[0] || "";
  const birthday = formatMrzDate(mrzLine2.match(/^(\d{6})/)?.[1] || "");
  const nameFromMrz = mrzLine3
    ? mrzLine3.replace(/<+/g, " ").replace(/[^A-Z ]/g, "").trim().replace(/\s+/g, " ")
    : "";
  const khmerLine = String(text || "").split(/\n+/).find((line) => /[\u1780-\u17ff]/.test(line) && !/\d/.test(line)) || "";
  return {
    name: nameFromMrz,
    khmerName: khmerLine.replace(/.*[:：]/, "").trim(),
    idNumber: idFromText || idFromMrz,
    birthday
  };
}

async function imageFileToBitmap(file) {
  if (window.createImageBitmap) return createImageBitmap(file);
  return loadImage(await readFileAsDataUrl(file));
}

async function cropIdImage(file, area = "full") {
  const image = await imageFileToBitmap(file);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const width = image.width;
  const height = image.height;
  const crop = area === "mrz"
    ? { x: 0, y: Math.round(height * 0.55), width, height: Math.round(height * 0.45) }
    : area === "top"
      ? { x: Math.round(width * 0.22), y: 0, width: Math.round(width * 0.76), height: Math.round(height * 0.58) }
      : { x: 0, y: 0, width, height };
  const scale = Math.min(2.5, Math.max(1.2, 1800 / crop.width));
  canvas.width = Math.round(crop.width * scale);
  canvas.height = Math.round(crop.height * scale);
  context.filter = area === "mrz" ? "grayscale(1) contrast(1.9) brightness(1.08)" : "grayscale(1) contrast(1.35)";
  context.drawImage(image, crop.x, crop.y, crop.width, crop.height, 0, 0, canvas.width, canvas.height);
  if (area === "mrz") {
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    for (let index = 0; index < pixels.data.length; index += 4) {
      const value = pixels.data[index] < 165 ? 0 : 255;
      pixels.data[index] = value;
      pixels.data[index + 1] = value;
      pixels.data[index + 2] = value;
    }
    context.putImageData(pixels, 0, 0);
  }
  return canvas.toDataURL("image/png");
}

async function scanCambodiaId(file) {
  const mrzImage = await cropIdImage(file, "mrz");
  const topImage = await cropIdImage(file, "top");
  const mrzResult = await Tesseract.recognize(mrzImage, "eng", {
    tessedit_char_whitelist: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<",
    preserve_interword_spaces: "1"
  });
  let topText = "";
  try {
    const topResult = await Tesseract.recognize(topImage, "eng+khm", { preserve_interword_spaces: "1" });
    topText = topResult.data.text || "";
  } catch (error) {
    console.warn("Khmer OCR fallback skipped.", error);
  }
  const parsedMrz = parseCambodiaIdText(mrzResult.data.text || "");
  const parsedTop = parseCambodiaIdText(topText);
  return {
    name: parsedMrz.name || parsedTop.name,
    khmerName: parsedTop.khmerName,
    idNumber: parsedMrz.idNumber || parsedTop.idNumber,
    birthday: parsedMrz.birthday || parsedTop.birthday
  };
}

function applyIdScanToForm(form, result) {
  if (result.name && !form.name.value.trim()) form.name.value = result.name;
  if (result.khmerName && !form.khmerName.value.trim()) form.khmerName.value = result.khmerName;
  if (result.idNumber && !form.idNumber.value.trim()) form.idNumber.value = result.idNumber;
  if (result.birthday && !form.birthday.value) form.birthday.value = result.birthday;
}

async function readStaffIdPhoto(input) {
  const file = input.files?.[0];
  if (!file) return;
  const form = input.form;
  const image = file.type.startsWith("image/") ? await compressImageFile(file, 180) : { dataUrl: await readFileAsDataUrl(file) };
  form.idPhotoData.value = image.dataUrl;
  const idMatch = file.name.match(/\d{6,}/);
  if (idMatch && !form.idNumber.value) form.idNumber.value = idMatch[0];
  if (!window.Tesseract) return;
  input.disabled = true;
  try {
    const parsed = await scanCambodiaId(file);
    applyIdScanToForm(form, parsed);
  } catch (error) {
    console.error(error);
    alert("ID scan could not read clearly. Please enter or correct staff information manually.");
  } finally {
    input.disabled = false;
  }
}

function render() {
  const cleaned = cleanupOrphanRecords();
  if (cleaned) persist();
  refreshSavedCommissions();
  const views = {
    dashboard: dashboardView,
    attendanceCheckIn: attendanceCheckInView,
    commissionEntry: commissionEntryView,
    myHistory: myHistoryView,
    staffManagement: staffView,
    products: productsView,
    attendance: attendanceView,
    commissionReview: commissionReviewView,
    payroll: payrollView,
    settings: settingsView,
    backup: backupView
  };
  const view = views[state.view] || dashboardView;
  document.getElementById("app").innerHTML = appShell(state.session ? view() : "");
  const commissionForm = document.querySelector('[data-form="commission-entry"]');
  if (commissionForm) updateCommissionFields(commissionForm);
  const attendanceForm = document.querySelector('[data-form="attendance"]');
  if (attendanceForm) syncAttendanceForm(attendanceForm);
  updateLoginRole();
}

function changeLanguage(language) {
  state.language = language;
  persist();
  render();
}

function updateLoginRole() {
  const role = document.getElementById("loginRole");
  const staffField = document.querySelector("[data-login-staff]");
  if (!role || !staffField) return;
  staffField.hidden = role.value === "admin";
}

function login(event) {
  event.preventDefault();
  const role = document.getElementById("loginRole").value;
  const password = document.getElementById("loginPassword").value;
  if (role === "admin") {
    if (password !== (state.settings.adminPassword || "admin123")) return alert(t("loginError"));
    if (document.getElementById("rememberLogin")?.checked) saveRememberedLogin({ role: "admin" });
    setState({ session: { role: "admin" }, view: "dashboard" });
    return;
  }
  const staffId = document.getElementById("loginStaff").value;
  const staff = state.staff.find((person) => person.id === staffId);
  if (!staff || staff.password !== password) return alert(t("loginError"));
  if (document.getElementById("rememberLogin")?.checked) saveRememberedLogin({ role: "staff", staffId });
  setState({ session: { role: "staff", staffId }, view: "commissionEntry" });
}

function logout() {
  clearRememberedLogin();
  setState({ session: null, view: "dashboard" });
}

function setView(view) {
  setState({ view });
}

function formData(form) {
  return Object.fromEntries(new FormData(form).entries());
}

function updateDashboardFilters(event) {
  event?.preventDefault();
  const form = event?.currentTarget?.closest?.("form") || document.querySelector(".content form");
  if (!form) return;
  const data = formData(form);
  state.dashboardFilters = {
    month: data.month || state.settings.payrollMonth,
    staffId: data.staffId || "all"
  };
  persist();
  render();
}

async function submitQrCheckIn(event) {
  event.preventDefault();
  const staff = currentStaff();
  if (!staff) return;
  const data = formData(event.currentTarget);
  const action = event.submitter?.value || "in";
  await processQrValue(data.qrCode, action);
}

async function handleQrAction(action) {
  if (window.pendingUploadedQrValue) {
    await processQrValue(window.pendingUploadedQrValue, action);
    return;
  }
  openQrCameraCapture(action);
}

async function processQrValue(value, action = "in") {
  const staff = currentStaff();
  if (!staff) return;
  const existing = (state.checkins || []).find((item) => item.staffId === staff.id && item.date === todayIso());
  const validation = action === "out" && existing && validateTableAttendanceCode(value)
    ? { ok: true, type: "table" }
    : validateQrForStaff(value, staff);
  if (!validation.ok) return alert(validation.reason === "expired" ? "QR code expired. Please ask admin to create a new QR." : t("invalidQrCode"));
  await saveAttendanceScan(staff, validation.type, action);
}

async function saveAttendanceScan(staff, qrType = "table", action = "in") {
  const today = todayIso();
  const actualTime = currentTimeText();
  const existing = (state.checkins || []).find((item) => item.staffId === staff.id && item.date === today);
  if (existing?.actualCheckOut) return alert("Check-in and check-out already completed today.");
  if (action === "out" && !existing) return alert("Please scan in first.");
  if (action === "in" && existing) return alert("Already scanned in. Please use Scan Out when leaving.");
  if (existing) {
    existing.actualCheckOut = actualTime;
    existing.checkedOutAt = new Date().toISOString();
    existing.status = existing.status === "late" ? "late" : "onTime";
    persist();
    try {
      await cloudSet("checkins", checkinDocId(existing.staffId, existing.date), existing);
    } catch (error) {
      console.error(error);
      alert("Checked out on this device, but cloud sync failed.");
    }
    alert("Checked out.");
    window.pendingUploadedQrValue = "";
    setQrUploadStatus("");
    stopQrScanner();
    render();
    return;
  }

  const result = checkinStatus(staff, actualTime);
  const record = {
    staffId: staff.id,
    staffName: staff.name,
    date: today,
    month: today.slice(0, 7),
    checkInTime: actualTime,
    requiredTime: result.requiredTime,
    lateMinutes: result.lateMinutes,
    status: result.status,
    workType: staff.workType || "fullDay",
    checkOutTime: staff.checkOutTime || "18:00",
    actualCheckOut: "",
    qrType,
    createdAt: new Date().toISOString()
  };
  state.checkins = (state.checkins || []).filter((item) => !(item.staffId === staff.id && item.date === today));
  state.checkins.push(record);
  staff.active = true;
  staff.activatedAt = staff.activatedAt || new Date().toISOString();
  const attendanceRecord = syncMonthlyAttendanceFromCheckins(staff.id, record.month);
  persist();
  try {
    await cloudSet("checkins", checkinDocId(record.staffId, record.date), record);
    await cloudSet("attendance", attendanceDocId(attendanceRecord), attendanceRecord);
    await cloudSet("staff", staff.id, staff);
  } catch (error) {
    console.error(error);
    alert("Checked in on this device, but cloud sync failed.");
  }
  alert(t("saved"));
  window.pendingUploadedQrValue = "";
  setQrUploadStatus("");
  stopQrScanner();
  render();
}

async function submitDayOffRequest(event) {
  event.preventDefault();
  const staff = currentStaff();
  if (!staff) return;
  const data = formData(event.currentTarget);
  const record = {
    id: uid(),
    staffId: staff.id,
    staffName: staff.name,
    date: data.date,
    notes: data.notes || "",
    status: "Pending",
    createdAt: new Date().toISOString()
  };
  state.dayOffRequests = [...(state.dayOffRequests || []), record];
  persist();
  try {
    await cloudSet("dayOffRequests", dayOffDocId(record), record);
  } catch (error) {
    console.error(error);
    alert("Request saved on this device, but cloud sync failed.");
  }
  alert(t("saved"));
  render();
}

async function updateDayOffRequestStatus(id, status) {
  const request = (state.dayOffRequests || []).find((item) => item.id === id);
  if (!request) return;
  request.status = status;
  request.reviewedAt = new Date().toISOString();
  persist();
  try {
    await cloudSet("dayOffRequests", dayOffDocId(request), request);
  } catch (error) {
    console.error(error);
    alert("Status changed on this device, but cloud sync failed.");
  }
  render();
}

let qrScannerStream = null;
let qrScannerTimer = null;

async function detectQrFromImageSource(source) {
  let nativeValue = "";
  if ("BarcodeDetector" in window) {
    try {
      const detector = new BarcodeDetector({ formats: ["qr_code"] });
      const codes = await detector.detect(source);
      nativeValue = codes[0]?.rawValue || "";
    } catch (error) {
      console.warn("Native QR detection failed, using fallback.", error);
    }
    if (nativeValue) return nativeValue;
  }
  if (!window.jsQR) return "";
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  canvas.width = source.videoWidth || source.width;
  canvas.height = source.videoHeight || source.height;
  if (!canvas.width || !canvas.height) return "";
  context.drawImage(source, 0, 0, canvas.width, canvas.height);
  const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
  return jsQR(imageData.data, imageData.width, imageData.height)?.data || "";
}

function setQrUploadStatus(message) {
  const status = document.getElementById("qrUploadStatus");
  if (status) status.textContent = message;
}

async function startQrScanner(action = "in") {
  const staff = currentStaff();
  if (!staff) return;
  if (!("BarcodeDetector" in window) && !window.jsQR) {
    openQrCameraCapture(action);
    return;
  }
  const scanner = document.getElementById("qrScanner");
  const video = document.getElementById("qrVideo");
  if (!scanner || !video) return;
  try {
    stopQrScanner();
    const getMedia = navigator.mediaDevices?.getUserMedia?.bind(navigator.mediaDevices);
    if (!getMedia) {
      openQrCameraCapture(action);
      return;
    }
    qrScannerStream = await getMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    video.srcObject = qrScannerStream;
    video.setAttribute("playsinline", "");
    video.muted = true;
    scanner.hidden = false;
    await video.play();
    qrScannerTimer = window.setInterval(async () => {
      if (!video.srcObject) return;
      const value = await detectQrFromImageSource(video);
      if (!value) return;
      const validation = validateQrForStaff(value, staff);
      if (!validation.ok) {
        alert(validation.reason === "expired" ? "QR code expired. Please ask admin to create a new QR." : t("invalidQrCode"));
        return;
      }
      await saveAttendanceScan(staff, validation.type, action);
    }, 900);
  } catch (error) {
    console.error(error);
    openQrCameraCapture(action);
  }
}

function openQrCameraCapture(action = "in") {
  window.pendingQrAction = action;
  const capture = document.getElementById("qrCameraCapture");
  if (capture) {
    capture.value = "";
    capture.click();
    return;
  }
  alert(t("cameraNotSupported"));
}

function stopQrScanner() {
  if (qrScannerTimer) window.clearInterval(qrScannerTimer);
  qrScannerTimer = null;
  if (qrScannerStream) qrScannerStream.getTracks().forEach((track) => track.stop());
  qrScannerStream = null;
  const scanner = document.getElementById("qrScanner");
  const video = document.getElementById("qrVideo");
  if (video) video.srcObject = null;
  if (scanner) scanner.hidden = true;
}

async function readQrFromFile(file) {
  let bitmap;
  try {
    bitmap = window.createImageBitmap ? await createImageBitmap(file) : null;
  } catch {
    bitmap = null;
  }
  if (!bitmap) bitmap = await loadImage(await readFileAsDataUrl(file));
  return detectQrFromImageSource(bitmap);
}

async function readUploadedQr(input) {
  const file = input.files?.[0];
  if (!file) return;
  setQrUploadStatus("Reading QR...");
  if (!("BarcodeDetector" in window) && !window.jsQR) {
    alert(t("cameraNotSupported"));
    return;
  }
  try {
    const value = await readQrFromFile(file);
    if (!value) {
      setQrUploadStatus("Could not read QR. Please try a clearer image.");
      return alert(t("invalidQrCode"));
    }
    window.pendingUploadedQrValue = value;
    setQrUploadStatus("QR loaded. Tap Scan In or Scan Out.");
  } catch (error) {
    console.error(error);
    alert(t("invalidQrCode"));
  }
}

async function readCameraQr(input) {
  const file = input.files?.[0];
  if (!file) return;
  setQrUploadStatus("Reading QR...");
  try {
    const value = await readQrFromFile(file);
    if (!value) {
      setQrUploadStatus("Could not read QR. Please retake the photo closer and clearer.");
      return alert(t("invalidQrCode"));
    }
    await processQrValue(value, window.pendingQrAction || "in");
  } catch (error) {
    console.error(error);
    alert(t("invalidQrCode"));
  }
}

async function submitCommission(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const data = formData(form);
  const file = form.invoiceFile.files[0];
  const saveEntry = async (invoiceData = "", invoiceName = file?.name || "") => {
    const entry = {
      id: uid(),
      createdAt: new Date().toISOString(),
      staffId: state.session.staffId,
      date: data.date,
      category: data.category,
      productId: data.productId,
      originalInvoiceAmount: Number(data.invoiceAmount) || 0,
      invoiceCurrency: data.invoiceCurrency || "USD",
      invoiceAmount: toUsd(data.invoiceAmount, data.invoiceCurrency),
      quantity: Number(data.quantity) || 1,
      bodyParts: Number(data.bodyParts) || 1,
      notes: data.notes || "",
      invoiceName,
      invoiceData
    };
    entry.commission = calculateCommission(entry);
    state.commissions.push(entry);
    persist();
    try {
      await saveCommissionToCloud(entry);
    } catch (error) {
      console.error(error);
      alert("Saved on this device, but cloud sync failed. Please check Firebase Firestore and Storage are enabled.");
    }
    alert(t("saved"));
    render();
  };
  if (!file) return saveEntry();
  try {
    if (file.type.startsWith("image/")) {
      const compressed = await compressImageFile(file);
      return saveEntry(compressed.dataUrl, compressed.name);
    }
    const dataUrl = await readFileAsDataUrl(file);
    return saveEntry(dataUrl, file.name);
  } catch (error) {
    console.error(error);
    const dataUrl = await readFileAsDataUrl(file);
    return saveEntry(dataUrl, file.name);
  }
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function loadImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = dataUrl;
  });
}

function canvasToDataUrl(canvas, quality) {
  return canvas.toDataURL("image/jpeg", quality);
}

function dataUrlSizeKb(dataUrl) {
  const base64 = String(dataUrl).split(",")[1] || "";
  return Math.ceil((base64.length * 3) / 4 / 1024);
}

async function compressImageFile(file, targetKb = 150) {
  const original = await readFileAsDataUrl(file);
  const image = await loadImage(original);
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  let maxSide = Math.min(1600, Math.max(image.width, image.height));
  let output = original;

  for (let pass = 0; pass < 8; pass += 1) {
    const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
    canvas.width = Math.max(900, Math.round(image.width * scale));
    canvas.height = Math.max(900, Math.round(image.height * scale));
    if (image.width > image.height) canvas.height = Math.max(1, Math.round(image.height * (canvas.width / image.width)));
    else canvas.width = Math.max(1, Math.round(image.width * (canvas.height / image.height)));
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    for (const quality of [0.86, 0.78, 0.7, 0.62, 0.54]) {
      output = canvasToDataUrl(canvas, quality);
      if (dataUrlSizeKb(output) <= targetKb) return { dataUrl: output, name: `${file.name.replace(/\.[^.]+$/, "")}-compressed.jpg` };
    }
    maxSide *= 0.82;
  }
  return { dataUrl: output, name: `${file.name.replace(/\.[^.]+$/, "")}-compressed.jpg` };
}

function updateCommissionFields(form) {
  if (!form) return;
  const category = form.category?.value;
  const bodyPartsField = form.querySelector('[data-field="bodyParts"]');
  const productField = form.querySelector('[data-field="productId"]');
  if (bodyPartsField) bodyPartsField.hidden = category !== "serviceNurse";
  if (productField) productField.hidden = category !== "productSale";
}

async function saveStaff(event) {
  event.preventDefault();
  const data = formData(event.currentTarget);
  const existing = data.id ? state.staff.find((person) => person.id === data.id) : null;
  const existingPhoto = existing?.idPhotoData || "";
  const record = {
    id: data.id || uid(),
    name: data.name,
    khmerName: data.khmerName || "",
    username: data.username,
    password: data.password,
    position: data.position,
    idNumber: data.idNumber || "",
    birthday: data.birthday || "",
    phone: data.phone || "",
    idPhotoData: data.idPhotoData || existingPhoto,
    baseSalary: Number(data.baseSalary) || 0,
    checkInTime: data.checkInTime || "09:00",
    checkOutTime: data.checkOutTime || "18:00",
    workType: data.workType || "fullDay",
    attendanceQrCode: existing?.attendanceQrCode || "",
    attendanceQrExpiresAt: existing?.attendanceQrExpiresAt || "",
    active: Boolean(existing?.active)
  };
  if (existing) Object.assign(existing, record);
  else state.staff.push(record);
  persist();
  await cloudSet("staff", record.id, record).catch(console.error);
  render();
  showQrModal(record);
}

function editStaff(id) {
  const person = state.staff.find((item) => item.id === id);
  const form = document.querySelector("form");
  Object.entries(person).forEach(([key, value]) => {
    if (form[key]) form[key].value = String(value);
  });
  if (form.idPhotoData) form.idPhotoData.value = person.idPhotoData || "";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function removeLocalStaffData(staffId) {
  state.commissions = (state.commissions || []).filter((item) => item.staffId !== staffId);
  state.attendance = (state.attendance || []).filter((item) => item.staffId !== staffId);
  state.checkins = (state.checkins || []).filter((item) => item.staffId !== staffId);
  state.dayOffRequests = (state.dayOffRequests || []).filter((item) => item.staffId !== staffId);
}

async function deleteStaff(id) {
  const staff = state.staff.find((person) => person.id === id);
  if (!staff) return;
  if (!confirm(`${t("delete")}: ${staff.name}?`)) return;
  state.staff = state.staff.filter((person) => person.id !== id);
  removeLocalStaffData(id);
  if (state.session?.staffId === id) state.session = null;
  persist();
  try {
    await cloudDeleteStaffData(id);
    await cloudDelete("staff", id);
  } catch (error) {
    console.error(error);
    alert("Staff was deleted on this device, but cloud cleanup failed. Please check internet and try Reset Staff Data if needed.");
  }
  render();
}

function saveProduct(event) {
  event.preventDefault();
  const data = formData(event.currentTarget);
  const existing = data.id ? state.products.find((item) => item.id === data.id) : null;
  const record = {
    id: data.id || uid(),
    name: data.name,
    price: Number(data.price) || 0,
    commissionType: data.commissionType,
    commissionValue: Number(data.commissionValue) || 0,
    active: data.active === "true"
  };
  if (existing) Object.assign(existing, record);
  else state.products.push(record);
  persist();
  cloudSet("products", record.id, record).catch(console.error);
  render();
}

function editProduct(id) {
  const item = state.products.find((product) => product.id === id);
  const form = document.querySelector("form");
  Object.entries(item).forEach(([key, value]) => {
    if (form[key]) form[key].value = String(value);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteProduct(id) {
  if (!confirm(t("delete"))) return;
  state.products = state.products.filter((item) => item.id !== id);
  persist();
  cloudDelete("products", id).catch(console.error);
  render();
}

function saveAttendance(event) {
  event.preventDefault();
  const data = formData(event.currentTarget);
  const existing = state.attendance.find((item) => item.staffId === data.staffId && item.month === data.month);
  const record = {
    staffId: data.staffId,
    month: data.month,
    lateDays: Number(data.lateDays) || 0,
    absentNotice: Number(data.absentNotice) || 0,
    absentNoNotice: Number(data.absentNoNotice) || 0,
    weekendAbsent: Number(data.weekendAbsent) || 0,
    weekendDeductionDays: Number(data.weekendDeductionDays) || 0,
    dayOffUsed: Number(data.dayOffUsed) || 0,
    approvedLeave: Number(data.approvedLeave) || 0,
    previousLoanBalance: Number(data.previousLoanBalance) || 0,
    advanceSalary: Number(data.advanceSalary) || 0,
    productLoan: Number(data.productLoan) || 0,
    loanReturn: Number(data.loanReturn) || 0,
    manualBonus: Number(data.manualBonus) || 0,
    manualDeduction: Number(data.manualDeduction) || 0,
    notes: data.notes || ""
  };
  if (existing) Object.assign(existing, record);
  else state.attendance.push(record);
  state.settings.payrollMonth = data.month;
  persist();
  cloudSet("attendance", attendanceDocId(record), record).catch(console.error);
  cloudSet("meta", "settings", state.settings).catch(console.error);
  render();
}

function saveSettings(event) {
  event.preventDefault();
  const data = formData(event.currentTarget);
  state.settings = {
    payrollMonth: data.payrollMonth,
    exchangeRate: Number(data.exchangeRate) || 4100,
    workingDays: Number(data.workingDays) || 28,
    allowedDaysOff: Number(data.allowedDaysOff) || 2,
    adminPassword: data.adminPassword || "admin123",
    googleClientId: data.googleClientId || "",
    driveFolderName: data.driveFolderName || "Beauna Salary Backup"
  };
  persist();
  cloudSet("meta", "settings", state.settings).catch(console.error);
  render();
}

function resetStaffData(event) {
  event.preventDefault();
  const data = formData(event.currentTarget);
  const staff = state.staff.find((person) => person.id === data.staffId);
  if (!staff) return;
  if (!confirm(`${t("resetStaffData")}: ${staff.name}?`)) return;
  removeLocalStaffData(data.staffId);
  persist();
  cloudDeleteStaffData(data.staffId).catch(console.error);
  render();
}

function resetPanelData() {
  if (!confirm(t("resetPanelData"))) return;
  state.commissions = [];
  state.attendance = [];
  state.checkins = [];
  state.dayOffRequests = [];
  persist();
  cloudDeletePanelData().catch(console.error);
  render();
}

function syncWeekendDeduction(form) {
  if (!form.weekendDeductionDays) return;
  form.weekendDeductionDays.value = (Number(form.weekendAbsent.value) || 0) * 3;
}

function syncAttendanceForm(form) {
  if (!form?.staffId || !form?.month) return;
  const staffId = form.staffId.value;
  const month = form.month.value;
  const existing = state.attendance.find((item) => item.staffId === staffId && item.month === month);
  const previousRemaining = loanBalanceFor(staffId, previousMonth(month));
  const values = {
    lateDays: 0,
    absentNotice: 0,
    absentNoNotice: 0,
    weekendAbsent: 0,
    weekendDeductionDays: 0,
    dayOffUsed: 0,
    approvedLeave: 0,
    previousLoanBalance: previousRemaining,
    advanceSalary: 0,
    productLoan: 0,
    loanReturn: 0,
    manualBonus: 0,
    manualDeduction: 0,
    notes: ""
  };
  Object.assign(values, existing || {});
  values.previousLoanBalance = Number(existing?.previousLoanBalance) || previousRemaining;

  Object.entries(values).forEach(([key, value]) => {
    if (form[key] && key !== "staffId" && key !== "month") form[key].value = value;
  });
}

function exportData() {
  const html = buildExcelReport(state.settings.payrollMonth);
  const blob = new Blob([html], { type: "application/vnd.ms-excel;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `beauna-salary-report-${state.settings.payrollMonth}.xls`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function excelCell(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[char]));
}

function tableHtml(title, headers, rows) {
  return `
    <h2>${excelCell(title)}</h2>
    <table>
      <thead><tr>${headers.map((header) => `<th>${excelCell(header)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${excelCell(cell)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table>`;
}

function staffMonthlyData(staffId, month = state.settings.payrollMonth) {
  const staff = state.staff.find((person) => person.id === staffId);
  const commissions = state.commissions.filter((item) => item.staffId === staffId && dateInMonth(item.date, month));
  const attendance = state.attendance.find((item) => item.staffId === staffId && item.month === month) || null;
  const payroll = payrollFor(staffId, month);
  return { staff, month, commissions, attendance, payroll };
}

function buildExcelReport(month = state.settings.payrollMonth) {
  const staffRows = state.staff.filter((person) => person.active).map((person) => staffMonthlyData(person.id, month));
  const payrollRows = staffRows.map(({ staff, payroll }) => [
    staff?.name || "",
    plainMoney(staff?.baseSalary),
    plainMoney(payroll.dailySalary),
    plainMoney(payroll.serviceCommission),
    plainMoney(payroll.productCommission),
    plainMoney(payroll.bonus),
    payroll.totalDayDeduction,
    plainMoney(payroll.previousLoanBalance),
    plainMoney(payroll.advanceSalary),
    plainMoney(payroll.productLoan),
    plainMoney(payroll.totalLoan),
    plainMoney(payroll.loanReturn),
    plainMoney(payroll.remainingLoan),
    plainMoney(payroll.deduction),
    plainMoney(payroll.finalSalary)
  ]);
  const commissionRows = staffRows.flatMap(({ staff, commissions }) =>
    commissions.map((item) => [
      item.date,
      staff?.name || "",
      t(item.category),
      plainMoney(item.invoiceAmount),
      plainMoney(item.commission),
      item.invoiceName || "",
      item.notes || ""
    ])
  );
  const attendanceRows = staffRows.map(({ staff, attendance }) => [
    staff?.name || "",
    attendance?.lateDays || 0,
    attendance?.absentNotice || 0,
    attendance?.absentNoNotice || 0,
    attendance?.weekendAbsent || 0,
    attendance?.weekendDeductionDays || 0,
    attendance?.dayOffUsed || 0,
    attendance?.approvedLeave || 0,
    plainMoney(attendance?.previousLoanBalance || loanBalanceFor(staff?.id, previousMonth(month))),
    plainMoney(attendance?.advanceSalary),
    plainMoney(attendance?.productLoan),
    plainMoney(attendance?.loanReturn),
    plainMoney(attendance?.manualBonus),
    plainMoney(attendance?.manualDeduction),
    attendance?.notes || ""
  ]);

  return `<!doctype html>
  <html><head><meta charset="utf-8" />
  <style>
    body { font-family: Arial, sans-serif; color: #1e2b27; }
    h1 { color: #075f3a; }
    h2 { margin-top: 24px; color: #008f4b; }
    table { border-collapse: collapse; width: 100%; margin-bottom: 18px; }
    th { background: #00a95a; color: #fff; font-weight: 700; }
    th, td { border: 1px solid #dce7e2; padding: 8px; text-align: left; }
    tr:nth-child(even) td { background: #f3f8f5; }
    .note { color: #ce3f82; font-weight: 700; }
  </style></head><body>
    <h1>Beauna Center - Salary & Commission</h1>
    <p class="note">Month: ${excelCell(monthFolderName(month))}</p>
    ${tableHtml("Payroll Summary", ["Staff", "Base Salary", "Salary/Day", "Service Commission", "Product Commission", "Bonus", "Total Day Deduction", "Previous Loan Remaining", "Advance Salary", "Product Loan", "Total Loan", "Loan Return", "Remaining Loan", "Deduction", "Final Salary"], payrollRows)}
    ${tableHtml("Commission Entries", ["Date", "Staff", "Category", "Invoice Amount", "Commission", "Invoice File", "Notes"], commissionRows)}
    ${tableHtml("Attendance & Loan", ["Staff", "Late Days", "Absent Notice", "Absent No Notice", "Weekend Absent", "Weekend Deduction Days", "Day Off Used", "Approved Leave", "Previous Loan Remaining", "Advance Salary", "Product Loan", "Loan Return", "Manual Bonus", "Manual Deduction", "Notes"], attendanceRows)}
  </body></html>`;
}

function backupJson() {
  return JSON.stringify({ ...state, session: null, backupCreatedAt: new Date().toISOString() }, null, 2);
}

function driveHeaders(token) {
  return { Authorization: `Bearer ${token}`, "Content-Type": "application/json" };
}

function driveSafeName(name) {
  return String(name || "").replace(/'/g, "\\'");
}

async function getGoogleAccessToken() {
  const clientId = state.settings.googleClientId?.trim();
  if (!clientId) throw new Error("missing-client-id");
  if (!window.google?.accounts?.oauth2) throw new Error("google-identity-unavailable");

  return new Promise((resolve, reject) => {
    const tokenClient = google.accounts.oauth2.initTokenClient({
      client_id: clientId,
      scope: "https://www.googleapis.com/auth/drive.file",
      callback: (response) => {
        if (response.error) reject(new Error(response.error));
        else resolve(response.access_token);
      }
    });
    tokenClient.requestAccessToken({ prompt: "consent" });
  });
}

async function findDriveFolder(token, name, parentId = "root") {
  const q = [
    "mimeType='application/vnd.google-apps.folder'",
    `name='${driveSafeName(name)}'`,
    `'${parentId}' in parents`,
    "trashed=false"
  ].join(" and ");
  const url = `https://www.googleapis.com/drive/v3/files?q=${encodeURIComponent(q)}&fields=files(id,name,webViewLink)&spaces=drive`;
  const response = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!response.ok) throw new Error("folder-search-failed");
  const data = await response.json();
  return data.files?.[0] || null;
}

async function createDriveFolder(token, name, parentId = "root") {
  const response = await fetch("https://www.googleapis.com/drive/v3/files?fields=id,name,webViewLink", {
    method: "POST",
    headers: driveHeaders(token),
    body: JSON.stringify({
      name,
      mimeType: "application/vnd.google-apps.folder",
      parents: [parentId]
    })
  });
  if (!response.ok) throw new Error("folder-create-failed");
  return response.json();
}

async function getOrCreateDriveFolder(token, name, parentId = "root") {
  return (await findDriveFolder(token, name, parentId)) || createDriveFolder(token, name, parentId);
}

async function uploadFileToDrive(token, folderId, filename, content, mimeType = "application/json") {
  const boundary = `beauna_${Date.now()}`;
  const metadata = { name: filename, mimeType, parents: [folderId] };
  const body = new Blob([
    `--${boundary}`,
    "Content-Type: application/json; charset=UTF-8",
    "",
    JSON.stringify(metadata),
    `--${boundary}`,
    `Content-Type: ${mimeType}`,
    "",
    content,
    `--${boundary}--`
  ].flatMap((part) => (typeof part === "string" ? [part, "\r\n"] : [part, "\r\n"])));

  const response = await fetch("https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart&fields=id,name,webViewLink", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": `multipart/related; boundary=${boundary}`
    },
    body
  });
  if (!response.ok) throw new Error("backup-upload-failed");
  return response.json();
}

function dataUrlParts(dataUrl) {
  const match = String(dataUrl || "").match(/^data:([^;,]+)(;base64)?,(.*)$/);
  if (!match) return null;
  const mimeType = match[1] || "application/octet-stream";
  const isBase64 = Boolean(match[2]);
  const data = match[3] || "";
  if (!isBase64) return { mimeType, bytes: new TextEncoder().encode(decodeURIComponent(data)) };
  const binary = atob(data);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index);
  return { mimeType, bytes };
}

async function uploadStaffMonthToDrive(token, monthFolder, staffId, month) {
  const { staff, commissions, attendance, payroll } = staffMonthlyData(staffId, month);
  if (!staff) return null;
  const staffFolder = await getOrCreateDriveFolder(token, staff.name, monthFolder.id);
  const staffPayload = {
    backupCreatedAt: new Date().toISOString(),
    month,
    monthName: monthFolderName(month),
    staff,
    payroll,
    attendance,
    commissions: commissions.map((item) => ({ ...item, invoiceData: item.invoiceData ? `[uploaded separately: ${item.invoiceName || "invoice"}]` : "" }))
  };
  await uploadFileToDrive(token, staffFolder.id, `${staff.name}-${month}-data.json`, JSON.stringify(staffPayload, null, 2), "application/json");
  const staffExcel = buildExcelReportForRows(`${staff.name} - ${monthFolderName(month)}`, [{ staff, payroll }], commissions, [{ staff, attendance }], month);
  await uploadFileToDrive(token, staffFolder.id, `${staff.name}-${month}-report.xls`, staffExcel, "application/vnd.ms-excel");

  for (const entry of commissions.filter((item) => item.invoiceData)) {
    const parts = dataUrlParts(entry.invoiceData);
    if (!parts) continue;
    const safeName = entry.invoiceName || `invoice-${entry.date}-${entry.id}`;
    await uploadFileToDrive(token, staffFolder.id, safeName, parts.bytes, parts.mimeType);
  }
  return staffFolder;
}

async function autoSyncStaffInvoice(entry) {
  if (!state.settings.googleClientId?.trim()) return;
  try {
    const token = await getGoogleAccessToken();
    const rootFolder = await getOrCreateDriveFolder(token, state.settings.driveFolderName || "Beauna Salary Backup");
    const monthFolder = await getOrCreateDriveFolder(token, monthFolderName(entry.date.slice(0, 7)), rootFolder.id);
    const staff = state.staff.find((person) => person.id === entry.staffId);
    if (!staff) return;
    const staffFolder = await getOrCreateDriveFolder(token, staff.name, monthFolder.id);
    await uploadSingleInvoiceToDrive(token, staffFolder.id, entry);
    const monthly = staffMonthlyData(entry.staffId, entry.date.slice(0, 7));
    monthly.commissions = monthly.commissions.map((item) => ({ ...item, invoiceData: item.invoiceData ? `[uploaded separately: ${item.invoiceName || "invoice"}]` : "" }));
    await uploadFileToDrive(token, staffFolder.id, `${staff.name}-${entry.date.slice(0, 7)}-data.json`, JSON.stringify(monthly, null, 2), "application/json");
  } catch (error) {
    console.error(error);
    alert(t("autoSyncFailed"));
  }
}

async function uploadSingleInvoiceToDrive(token, folderId, entry) {
  const parts = dataUrlParts(entry.invoiceData);
  if (!parts) return;
  const safeName = entry.invoiceName || `invoice-${entry.date}-${entry.id}`;
  await uploadFileToDrive(token, folderId, safeName, parts.bytes, parts.mimeType);
}

function buildExcelReportForRows(title, payrollRowsData, commissions, attendanceRowsData, month) {
  const payrollRows = payrollRowsData.map(({ staff, payroll }) => [
    staff?.name || "", plainMoney(staff?.baseSalary), plainMoney(payroll.dailySalary), plainMoney(payroll.serviceCommission),
    plainMoney(payroll.productCommission), plainMoney(payroll.bonus), payroll.totalDayDeduction, plainMoney(payroll.previousLoanBalance),
    plainMoney(payroll.advanceSalary), plainMoney(payroll.productLoan), plainMoney(payroll.totalLoan), plainMoney(payroll.loanReturn),
    plainMoney(payroll.remainingLoan), plainMoney(payroll.deduction), plainMoney(payroll.finalSalary)
  ]);
  const commissionRows = commissions.map((item) => [
    item.date, staffName(item.staffId), t(item.category), plainMoney(item.invoiceAmount), plainMoney(item.commission), item.invoiceName || "", item.notes || ""
  ]);
  const attendanceRows = attendanceRowsData.map(({ staff, attendance }) => [
    staff?.name || "", attendance?.lateDays || 0, attendance?.absentNotice || 0, attendance?.absentNoNotice || 0, attendance?.weekendAbsent || 0,
    attendance?.weekendDeductionDays || 0, attendance?.dayOffUsed || 0, attendance?.approvedLeave || 0,
    plainMoney(attendance?.previousLoanBalance || loanBalanceFor(staff?.id, previousMonth(month))), plainMoney(attendance?.advanceSalary),
    plainMoney(attendance?.productLoan), plainMoney(attendance?.loanReturn), plainMoney(attendance?.manualBonus), plainMoney(attendance?.manualDeduction),
    attendance?.notes || ""
  ]);
  return `<!doctype html><html><head><meta charset="utf-8" /><style>
    body{font-family:Arial,sans-serif;color:#1e2b27} h1{color:#075f3a} h2{color:#008f4b;margin-top:24px}
    table{border-collapse:collapse;width:100%;margin-bottom:18px} th{background:#00a95a;color:#fff;font-weight:700}
    th,td{border:1px solid #dce7e2;padding:8px;text-align:left} tr:nth-child(even) td{background:#f3f8f5}
  </style></head><body><h1>${excelCell(title)}</h1><p>Month: ${excelCell(monthFolderName(month))}</p>
  ${tableHtml("Payroll Summary", ["Staff", "Base Salary", "Salary/Day", "Service Commission", "Product Commission", "Bonus", "Total Day Deduction", "Previous Loan Remaining", "Advance Salary", "Product Loan", "Total Loan", "Loan Return", "Remaining Loan", "Deduction", "Final Salary"], payrollRows)}
  ${tableHtml("Commission Entries", ["Date", "Staff", "Category", "Invoice Amount", "Commission", "Invoice File", "Notes"], commissionRows)}
  ${tableHtml("Attendance & Loan", ["Staff", "Late Days", "Absent Notice", "Absent No Notice", "Weekend Absent", "Weekend Deduction Days", "Day Off Used", "Approved Leave", "Previous Loan Remaining", "Advance Salary", "Product Loan", "Loan Return", "Manual Bonus", "Manual Deduction", "Notes"], attendanceRows)}
  </body></html>`;
}

async function syncToGoogleDrive() {
  try {
    if (!state.settings.googleClientId?.trim()) {
      alert(t("driveSyncMissingClient"));
      return;
    }
    const token = await getGoogleAccessToken();
    const rootFolder = await getOrCreateDriveFolder(token, state.settings.driveFolderName || "Beauna Salary Backup");
    const monthFolder = await getOrCreateDriveFolder(token, monthFolderName(state.settings.payrollMonth), rootFolder.id);
    const activeStaff = state.staff.filter((person) => person.active);
    for (const staff of activeStaff) {
      await uploadStaffMonthToDrive(token, monthFolder, staff.id, state.settings.payrollMonth);
    }
    await uploadFileToDrive(token, monthFolder.id, `All Staff-${state.settings.payrollMonth}-report.xls`, buildExcelReport(state.settings.payrollMonth), "application/vnd.ms-excel");
    alert(`${t("driveSyncSuccess")}\n${state.settings.driveFolderName || "Beauna Salary Backup"} / ${monthFolderName(state.settings.payrollMonth)}\n${activeStaff.length} staff folders synced.`);
  } catch (error) {
    console.error(error);
    alert(error.message === "missing-client-id" ? t("driveSyncMissingClient") : t("driveSyncFailed"));
  }
}

function importData(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = { ...defaultState(), ...JSON.parse(reader.result), session: null };
      persist();
      if (cloud.ready) {
        state.staff.forEach((record) => cloudSet("staff", record.id, record).catch(console.error));
        state.products.forEach((record) => cloudSet("products", record.id, record).catch(console.error));
        state.attendance.forEach((record) => cloudSet("attendance", attendanceDocId(record), record).catch(console.error));
        state.commissions.forEach((record) => saveCommissionToCloud(record).catch(console.error));
        cloudSet("meta", "settings", state.settings).catch(console.error);
      }
      render();
    } catch {
      alert("Import failed");
    }
  };
  reader.readAsText(file);
}

initCloudData();
render();
