export const translations = {
  importHospitalsCsv: { en: "Import Hospitals from CSV", ar: "استيراد المستشفيات من CSV" },
  hospitalCsvInstructions: { en: "Download the template and enter one hospital per row.", ar: "نزّل النموذج وأدخل مستشفى واحدًا في كل صف." },
  enterRejectionReason: { en: "Enter the rejection reason...", ar: "اكتب سبب الرفض..." },
  confirmRejection: { en: "Confirm Rejection", ar: "تأكيد الرفض" },
  rejectingDecision: { en: "Rejecting...", ar: "جارٍ الرفض..." },
  rejectRequestDeletion: { en: "Reject Request Deletion", ar: "رفض حذف الطلب" },
  importAccountsCsv: { en: "Import Accounts from CSV", ar: "استيراد الحسابات من CSV" },
  csvInstructions: { en: "Choose one account role per file. For donors, use YYYY-MM-DD for date of birth and male or female for biological sex.", ar: "اختر نوع حساب واحد لكل ملف. للمتبرعين، استخدم الصيغة YYYY-MM-DD لتاريخ الميلاد والقيمة male أو female للجنس البيولوجي." },
  csvDownloadTemplate: { en: "Download CSV template", ar: "تنزيل قالب CSV" },
  csvTooLarge: { en: "Choose a CSV file no larger than 128 KB.", ar: "اختر ملف CSV لا يتجاوز 128 كيلوبايت." },
  csvInvalidHeaders: { en: "The CSV headers must match the template for the selected role.", ar: "يجب أن تطابق أعمدة CSV قالب نوع الحساب المحدد." },
  csvInvalidFile: { en: "Could not read the CSV. Check its formatting and column count.", ar: "تعذّرت قراءة ملف CSV. تحقق من تنسيقه وعدد الأعمدة." },
  csvRowLimit: { en: "Import 1–50 records per file.", ar: "استورد من سجل واحد إلى 50 سجلًا لكل ملف." },
  csvMissingValue: { en: "A required value is missing.", ar: "هناك قيمة مطلوبة مفقودة." },
  csvCreated: { en: "Created:", ar: "تم الإنشاء:" },
  csvFailed: { en: "Failed:", ar: "تعذّر إنشاؤها:" },
  csvRecord: { en: "Record", ar: "السجل" },
  forgotPassword: { en: "Forgot password?", ar: "نسيت كلمة المرور؟" },
  resetPassword: { en: "Reset password", ar: "إعادة تعيين كلمة المرور" },
  sendPasswordReset: { en: "Send reset link", ar: "إرسال رابط إعادة التعيين" },
  passwordRecoveryFailed: { en: "Could not complete the request.", ar: "تعذّر إكمال الطلب." },
  invalidPasswordResetLink: { en: "This reset link is invalid.", ar: "رابط إعادة التعيين غير صالح." },
  passwordResetRequested: { en: "If an account exists for that address, a reset link will be sent.", ar: "إذا كان هناك حساب بهذا البريد الإلكتروني، فسيُرسل رابط إعادة التعيين." },
  passwordResetComplete: { en: "Password updated. Sign in with your new password.", ar: "تم تحديث كلمة المرور. سجّل الدخول بكلمة المرور الجديدة." },
  passwordResetRequirements: { en: "Use at least 12 characters, including uppercase and lowercase letters, a number, and a symbol.", ar: "استخدم 12 محرفًا على الأقل، بما فيها أحرف كبيرة وصغيرة ورقم ورمز." },
  authenticationRequired: { en: "Please sign in to continue.", ar: "يرجى تسجيل الدخول للمتابعة." },
  pendingProfileReverification: { en: "Pending re-verification", ar: "بانتظار إعادة التحقق" },
  donationPausedForProfileReview: { en: "New donations are paused while your profile changes are under review.", ar: "التبرعات الجديدة متوقفة مؤقتًا ريثما تتم مراجعة تغييرات ملفك الشخصي." },
  accountEditFailed: { en: "Failed to update account.", ar: "تعذّر تحديث الحساب." },
  accountEditFieldRequired: { en: "Name and phone fields cannot be cleared.", ar: "لا يمكن إفراغ حقول الاسم ورقم الهاتف." },
  administratorAccounts: { en: "Admins", ar: "المسؤولون" },
  hospitalAccounts: { en: "Hospital Accounts", ar: "حسابات المستشفيات" },
  donationPausedForDeletion: { en: "Donations are paused while this request is awaiting deletion review.", ar: "تم إيقاف التبرع مؤقتًا لهذا الطلب بانتظار مراجعة طلب الحذف." },
  requestDeletionApprovals: { en: "Request deletion approvals", ar: "طلبات حذف طلبات الدم" },
  noPendingRequestDeletions: { en: "No pending deletion requests.", ar: "لا توجد طلبات حذف قيد الانتظار." },
  requestDeletionsLoadFailed: { en: "Could not load deletion requests.", ar: "تعذّر تحميل طلبات الحذف." },
  requestDeletionReviewFailed: { en: "Could not process this deletion request.", ar: "تعذّرت معالجة طلب الحذف." },
  deletionReason: { en: "Deletion reason", ar: "سبب الحذف" },
  deleteRequest: { en: "Delete Request", ar: "حذف الطلب" },
  requestDeletion: { en: "Delete Blood Request", ar: "حذف طلب الدم" },
  requestDeletionDescription: { en: "Enter a reason for requesting deletion.", ar: "أدخل سبب طلب الحذف." },
  deletionApprovalNotice: { en: "An administrator must approve the deletion before your request is removed.", ar: "يجب أن يوافق المسؤول على طلب الحذف قبل إزالة طلب الدم." },
  submitDeletion: { en: "Submit Deletion Request", ar: "إرسال طلب الحذف" },
  submitDeletionAgain: { en: "Request Deletion Again", ar: "طلب الحذف مجددًا" },
  deletionAlreadyPending: { en: "A deletion request is already awaiting review.", ar: "يوجد طلب حذف قيد المراجعة." },
  deletionBlockedByAssignments: { en: "This request cannot be deleted while donors are assigned.", ar: "لا يمكن حذف هذا الطلب ما دام هناك متبرعون معيّنون له." },
  deletionBlockedByEdit: { en: "Wait for the pending edit to be reviewed before requesting deletion.", ar: "انتظر مراجعة التعديل المعلّق قبل طلب الحذف." },
  deletionPending: { en: "Deletion awaiting approval", ar: "الحذف بانتظار الموافقة" },
  deletionPendingDescription: { en: "Donations are paused while an administrator reviews your deletion request.", ar: "التبرعات متوقفة مؤقتًا ريثما يراجع المسؤول طلب الحذف." },
  deletionRejected: { en: "Deletion request rejected", ar: "تم رفض طلب الحذف" },
  deletionReasonRequired: { en: "A deletion reason is required.", ar: "سبب الحذف مطلوب." },
  deletionSubmissionFailed: { en: "Could not submit the deletion request.", ar: "تعذّر إرسال طلب الحذف." },
  approveRequestDeletion: { en: "Approve deletion", ar: "الموافقة على الحذف" },
  confirmApproveRequestDeletion: {
    en: "This will permanently delete the blood request. Confirm deletion?",
    ar: "سيتم حذف طلب الدم نهائيًا. هل تريد تأكيد الحذف؟",
  },
  // Navigation & General
  appTitle: {
    en: "Blood Bank",
    ar: "بنك الدم"
  },
  associationName: {
    en: "Lebanese Succor Association",
    ar: "جمعية الإسعاف اللبنانية"
  },
  switchLanguage: {
    en: "العربية (Arabic)",
    ar: "English"
  },
  welcome: {
    en: "Welcome",
    ar: "مرحباً بكم"
  },

  // Authentication Page
  login: {
    en: "Sign In",
    ar: "تسجيل الدخول"
  },
  register: {
    en: "Register",
    ar: "إنشاء حساب جديد"
  },

  // Login Form
  enterLoginCredentials: {
    en: "Please enter your login credentials",
    ar: "الرجاء إدخال بيانات تسجيل الدخول الخاصة بك"
  },
  emailOrPhone: {
    en: "Email or Phone Number",
    ar: "البريد الإلكتروني أو رقم الهاتف"
  },
  emailOrPhonePlaceholder: {
    en: "e.g. ex@ex.com or +96170123456",
    ar: "مثال: ex@ex.com أو +96170123456"
  },
  useEmailOrPhone: {
    en: "Use email or phone number",
    ar: "استخدم البريد الإلكتروني أو رقم الهاتف"
  },
  passwordPlaceholder: {
    en: "••••••••",
    ar: "••••••••"
  },
  password: {
    en: "Password",
    ar: "كلمة المرور"
  },
  confirmPassword: {
    en: "Confirm Password",
    ar: "تأكيد كلمة المرور"
  },
  confirmPasswordPlaceholder: {
    en: "••••••••",
    ar: "••••••••"
  },
  showHidePassword: {
    en: "Show/Hide Password",
    ar: "إظهار/إخفاء كلمة المرور"
  },
  stayLoggedIn: {
    en: "Stay logged in",
    ar: "ابقني مسجل الدخول"
  },
  signingIn: {
    en: "Signing in...",
    ar: "جار تسجيل الدخول..."
  },
  passwordsEncrypted: {
    en: "Passwords are encrypted on the server",
    ar: "كلمة المرور آمنة ومشفرة على الخادم"
  },

  // Registration Form
  registerAsDonor: {
    en: "Register as a Donor",
    ar: "إنشاء حساب متبرع جديد"
  },
  completeFormToCreateAccount: {
    en: "Complete the form to create your account",
    ar: "أكمل البيانات لإنشاء حسابك"
  },
  firstName: {
    en: "First Name",
    ar: "الاسم الأول"
  },
  firstNamePlaceholder: {
    en: "e.g. Ali",
    ar: "مثال: علي"
  },
  lastName: {
    en: "Last Name",
    ar: "اسم العائلة"
  },
  lastNamePlaceholder: {
    en: "e.g. Ahmad",
    ar: "مثال: أحمد"
  },
  email: {
    en: "Email",
    ar: "البريد الإلكتروني"
  },
  emailPlaceholder: {
    en: "e.g. donor@example.com",
    ar: "مثال: donor@example.com"
  },
  phoneLebanon: { en: "Lebanon", ar: "لبنان" },
  phoneCountryCode: { en: "Country calling code", ar: "رمز الاتصال الدولي" },
  phoneNationalPlaceholder: { en: "Digits after the country code", ar: "الأرقام بعد رمز الدولة" },
  signInWithEmail: { en: "Sign in with email", ar: "تسجيل الدخول بالبريد الإلكتروني" },
  signInWithPhone: { en: "Sign in with phone", ar: "تسجيل الدخول برقم الهاتف" },
  phoneNumber: {
    en: "Phone Number",
    ar: "رقم الهاتف"
  },
  phoneNumberPlaceholder: {
    en: "e.g. +96170123456",
    ar: "مثال: +96170123456"
  },
  bloodType: {
    en: "Blood Type",
    ar: "فصيلة الدم"
  },
  createAccount: {
    en: "Create Account",
    ar: "إنشاء الحساب"
  },


  // Navigation Tabs
  seekBloodTab: {
    en: "Seeking Blood Form",
    ar: "تقديم طلب دم"
  },
  allRequestsTab: {
    en: "Emergency Request Feed",
    ar: "طلبات الدم النشطة"
  },
  relationToPatient: {
    en: "Relation to Patient",
    ar: "صلة القرابة بالمريض"
  },

  // warning and error and success messages 
  emailOrPhoneRequired: {
    en: "Email or phone number is required.",
    ar: "البريد الإلكتروني أو رقم الهاتف مطلوب."
  },
  passwordRequired: {
    en: "Password is required.",
    ar: "كلمة المرور مطلوبة."
  },
  passwordsDoNotMatch: {
    en: "Passwords do not match.",
    ar: "كلمتا المرور غير متطابقتين."
  },
  passwordTooShort: {
    en: "Password must contain at least 12 characters, including uppercase, lowercase, a number, and a special character.",
    ar: "يجب أن تتكون كلمة المرور من 12 محرفاً على الأقل، وأن تتضمن حرفاً كبيراً وحرفاً صغيراً ورقماً ورمزاً خاصاً."
  },
  accountPendingVerification: {
    en: "Your account is pending verification by the admin. You will be notified once it is approved.",
    ar: "حسابك قيد التحقق من قبل المسؤول. سيتم إعلامك بمجرد الموافقة عليه."
  },
  loginSuccessful: {
    en: "Login successful! Redirecting...",
    ar: "تم تسجيل الدخول بنجاح! جاري إعادة التوجيه..."
  },
  fullNameRequired: {
    en: "Full name is required.",
    ar: "الاسم الكامل مطلوب."
  },
  invalidEmail: {
    en: "Please enter a valid email address.",
    ar: "الرجاء إدخال عنوان بريد إلكتروني صالح."
  },
  invalidPhone: {
    en: "Please enter a valid phone number.",
    ar: "الرجاء إدخال رقم هاتف صالح."
  },
  registrationSuccessful: {
    en: "Registration successful! You can now log in.",
    ar: "تم إنشاء الحساب بنجاح! يمكنك الآن تسجيل الدخول."
  },
  anErrorOccurred: {
    en: "An error occurred. Please try again.",
    ar: "حدث خطأ. الرجاء المحاولة مرة أخرى."
  },
  verificationSuccess: {
    en: "User verified successfully!",
    ar: "تم التحقق من المستخدم بنجاح!"
  },
  verificationError: {
    en: "Error verifying user. Please try again.",
    ar: "حدث خطأ أثناء التحقق من المستخدم. الرجاء المحاولة مرة أخرى."
  },

  // Admin Portal
  adminDashboard: {
    en: "Administration Dashboard",
    ar: "لوحة تحكم الإدارة"
  },
  adminDashboardDescription: {
    en: "Complete management for LSA Blood Bank System",
    ar: "إدارة شاملة لنظام جمعية الإسعاف اللبنانية"
  },
  totalDonors: {
    en: "Total Donors",
    ar: "إجمالي المتبرعين"
  },
  activeRequests: {
    en: "Active Requests",
    ar: "الطلبات النشطة"
  },
  fulfilledRequests: {
    en: "Fulfilled Requests",
    ar: "الطلبات المكتملة"
  },
  totalHospitals: {
    en: "Total Hospitals",
    ar: "عدد المستشفيات"
  },
  appointments: {
    en: "Appointments",
    ar: "المواعيد المحجوزة"
  },
  loading: {
    en: "Loading...",
    ar: "جاري التحميل..."
  },
  action: {
    en: "Actions",
    ar: "الإجراءات"
  },

  // Configurable Table
  filters: {
    en: "Filters",
    ar: "الفلاتر"
  },
  clearAll: {
    en: "Clear All",
    ar: "مسح الكل"
  },
  search: {
    en: "Search...",
    ar: "بحث..."
  },
  noMatchesFound: {
    en: "No matches found",
    ar: "لا توجد نتائج"
  },
  selected: {
    en: "selected",
    ar: "مختار"
  },
  columns: {
    en: "Columns",
    ar: "الأعمدة"
  },
  showHideColumns: {
    en: "Show/Hide Columns",
    ar: "إظهار/إخفاء الأعمدة"
  },
  showFilters: {
    en: "Show Filters",
    ar: "إظهار الفلاتر"
  },
  hideFilters: {
    en: "Hide Filters",
    ar: "إخفاء الفلاتر"
  },


  // Admin Portal Tabs

  // overview
  overviewTab: {
    en: "Overview",
    ar: "نظرة عامة"
  },

  // requests
  requestsTab: {
    en: "Requests",
    ar: "الطلبات"
  },
  allRequests: {
    en: "All Requests",
    ar: "جميع الطلبات"
  },
  requestAssignedSuccessfully: {
    en: "Request assigned successfully",
    ar: "تم تعيين الطلب بنجاح"
  },
  requestMatched: {
    en: "Successfully sent {{count}} notifications to eligible donors",
    ar: "تم إرسال {{count}} إشعار إلى المتبرعين المتطابقين"
  },
  requestUpdatedSuccessfully: {
    en: "Request updated successfully",
    ar: "تم تحديث الطلب بنجاح"
  },
  confirmDeleteRequest: {
    en: "Are you sure you want to delete this request?",
    ar: "هل أنت متأكد أنك تريد حذف هذا الطلب؟"
  },
  requestDeletedSuccessfully: {
    en: "Request deleted successfully",
    ar: "تم حذف الطلب بنجاح"
  },
  noRequestsFound: {
    en: "No requests found",
    ar: "لا توجد طلبات"
  },
  fatherName: {
    en: "Father's Name",
    ar: "اسم الأب"
  },
  bloodGenre: {
    en: "Blood Genre",
    ar: "نوع الدم"
  },
  assignedTo: {
    en: "Assigned To",
    ar: "معين ل"
  },
  notAssigned: {
    en: "Not Assigned",
    ar: "غير معين"
  },
  unknown: {
    en: "Unknown",
    ar: "غير معروف"
  },
  status: {
    en: "Status",
    ar: "الحالة"
  },
  pending: {
    en: "Pending",
    ar: "انتظار"
  },
  fulfilled: {
    en: "Fulfilled",
    ar: "مكتمل"
  },
  cancelled: {
    en: "Cancelled",
    ar: "ملغى"
  },
  matchingInProgress: {
    en: "Matching in Progress...",
    ar: "جاري البحث..."
  },
  matchDonors: {
    en: "Match Donors",
    ar: "مطابقة"
  },
  edit: {
    en: "Edit",
    ar: "تعديل"
  },
  delete: {
    en: "Delete",
    ar: "حذف"
  },
  date: {
    en: "Date",
    ar: "التاريخ"
  },
  description: {
    en: "Description",
    ar: "الوصف"
  },
  assignRequestToDonor: {
    en: "Assign Request to Donor",
    ar: "تعيين الطلب لمتبرع"
  },
  request: {
    en: "Request",
    ar: "الطلب"
  },
  selectDonor: {
    en: "Select Donor",
    ar: "اختر متبرع"
  },
  selectDonorPlaceholder: {
    en: "Select a donor from the list",
    ar: "اختر متبرع من القائمة"
  },
  assigning: {
    en: "Assigning...",
    ar: "جار التعيين..."
  },
  assign: {
    en: "Assign",
    ar: "تعيين"
  },
  apply: {
    en: "Apply",
    ar: "تطبيق"
  },
  cancel: {
    en: "Cancel",
    ar: "إلغاء"
  },
  editRequest: {
    en: "Edit Request",
    ar: "تعديل الطلب"
  },
  save: {
    en: "Save",
    ar: "حفظ"
  },



  // hospitals
  hospitalsTab: {
    en: "Hospitals",
    ar: "المستشفيات"
  },
  confirmDeleteHospital: {
    en: "Are you sure you want to delete this hospital?",
    ar: "هل أنت متأكد أنك تريد حذف هذا المستشفى؟"
  },
  location: {
    en: "Location",
    ar: "الموقع"
  },
  contact: {
    en: "Contact",
    ar: "رقم التواصل"
  },
  address: {
    en: "Address",
    ar: "العنوان"
  },
  add: {
    en: "Add",
    ar: "إضافة"
  },
  addHospital: {
    en: "Add Hospital",
    ar: "إضافة مستشفى"
  },
  editHospital: {
    en: "Edit Hospital",
    ar: "تعديل المستشفى"
  },
  hospitalName: {
    en: "Hospital Name",
    ar: "اسم المستشفى"
  },
  latitude: {
    en: "Latitude",
    ar: "خط العرض"
  },
  longitude: {
    en: "Longitude",
    ar: "خط الطول"
  },
  fname: {
    en: "First Name",
    ar: "الاسم الأول"
  },
  lname: {
    en: "Last Name",
    ar: "الاسم الأخير"
  },
  editAccount: {
    en: "Edit Account",
    ar: "تعديل الحساب"
  },
  role: {
    en: "Role",
    ar: "الدور"
  },
  contactName: {
    en: "Contact Name",
    ar: "اسم جهة الاتصال"
  },
  contactTitle: {
    en: "Contact Title",
    ar: "المسمى الوظيفي لجهة الاتصال"
  },

  // Donations
  donationsTab: {
    en: "Donations",
    ar: "التبرعات"
  },

  // accounts
  accountsTab: {
    en: "Accounts",
    ar: "المستخدمين"
  },
  confirmDeleteAccount: {
    en: "Are you sure you want to delete this account?",
    ar: "هل أنت متأكد أنك تريد حذف هذا الحساب؟"
  },
  role_donor: {
    en: "Donor",
    ar: "متبرع"
  },
  role_hospital: {
    en: "Hospital",
    ar: "مستشفى"
  },
  role_super_admin: {
    en: "Super Admin",
    ar: "مسؤول عام"
  },
  verified: {
    en: "Verified",
    ar: "تم التحقق"
  },

  // profiles
  profilesTab: {
    en: "Profile Requests",
    ar: "طلبات الملفات"
  },
  profileUpdate: {
    en: "Profile Update",
    ar: "تحديث الملف"
  },
  accountDeletion: {
    en: "Account Deletion",
    ar: "حذف الحساب"
  },
  requestType: {
    en: "Request Type",
    ar: "نوع الطلب"
  },
  details: {
    en: "Details",
    ar: "التفاصيل"
  },
  noReasonProvided: {
    en: "No reason provided",
    ar: "بدون سبب"
  },
  status: {
    en: "Status",
    ar: "الحالة"
  },
  approve: {
    en: "Approve",
    ar: "الموافقة"
  },
  reject: {
    en: "Reject",
    ar: "الرفض"
  },
  confirmApproveRequest: {
    en: "Are you sure you want to approve this request?",
    ar: "هل أنت متأكد من الموافقة على هذا الطلب؟"
  },
  confirmRejectRequest: {
    en: "Are you sure you want to reject this request?",
    ar: "هل أنت متأكد من رفض هذا الطلب؟"
  },
  noPendingRequests: {
    en: "No pending requests",
    ar: "لا توجد طلبات معلقة"
  },
  profileChangeRequests: {
    en: "Profile Change Requests",
    ar: "طلبات تغيير الملف الشخصي"
  },

  // management
  managementTab: {
    en: "Management",
    ar: "الإدارة"
  },
  donorCreatedSuccessfully: {
    en: "Donor account created successfully",
    ar: "تم إنشاء حساب المتبرع بنجاح"
  },
  hospitalCreatedSuccessfully: {
    en: "Hospital added successfully",
    ar: "تم إضافة المستشفى بنجاح"
  },
  superAdminCreatedSuccessfully: {
    en: "Super Admin account created successfully",
    ar: "تم إنشاء حساب المسؤول العام بنجاح"
  },
  addDonor: {
    en: "Add Donor",
    ar: "إضافة متبرع"
  },
  addHospital: {
    en: "Add Hospital",
    ar: "إضافة مستشفى"
  },
  addSuperAdmin: {
    en: "Add Super Admin",
    ar: "إضافة مسؤول عام"
  },
  systemManagement: {
    en: "System Management",
    ar: "إدارة النظام"
  },
  addAndManageUsers: {
    en: "Add and manage users.",
    ar: "إضافة وإدارة المستخدمين."
  },
  addNewDonor: {
    en: "Add New Donor",
    ar: "إضافة متبرع جديد"
  },
  addNewHospital: {
    en: "Add New Hospital",
    ar: "إضافة مستشفى جديد"
  },
  addNewSuperAdmin: {
    en: "Add New Super Admin",
    ar: "إضافة مسؤول عام جديد"
  },
  create: {
    en: "Create",
    ar: "إنشاء"
  },

  // Donor Portal

  // Requests Tab
  requestsTab: {
    en: "Requests",
    ar: "الطلبات"
  },
  allRequestsTab: {
    en: "All Requests",
    ar: "جميع الطلبات"
  },
  searchPlaceholder: {
    en: "Search by blood type, status, or description...",
    ar: "البحث حسب فصيلة الدم، الحالة، أو الوصف..."
  },
  all: {
    en: "All",
    ar: "الكل"
  },
  noRequestsFound: {
    en: "No requests found",
    ar: "لا توجد طلبات"
  },

  // Donor Available Requests Tab
  availableRequestsTab: {
    en: "Available Requests",
    ar: "الطلبات المتاحة"
  },
  donorAssignSuccess: {
    en: "You have been assigned successfully!",
    ar: "تم تعيين نفسك بنجاح!"
  },
  error: {
    en: "Error",
    ar: "خطأ"
  },
  availableRequestsCount: {
    en: "{{count}} available request{{count !== 1 ? 's' : ''}} matching your blood type ({{bloodType}})",
    ar: "{{count}} طلب متاح يتطابق مع فئة دمك ({{bloodType}})"
  },
  noAvailableRequests: {
    en: "No available requests at the moment",
    ar: "لا توجد طلبات متاحة حالياً"
  },
  notifyOnNewRequests: {
    en: "You'll be notified when new requests become available",
    ar: "سيتم إخطارك عند ظهور طلبات جديدة"
  },
  donateNow: {
    en: "Donate Now",
    ar: "تبرع"
  },
  view: {
    en: "view",
    ar: "التفاصيل"
  },

  // Request Form Tab
  createNewRequest: {
    en: "Create New Request",
    ar: "إنشاء طلب جديد"
  },
  accountNotVerified: {
    en: "Your account is not verified by the admin. You cannot create a new request until your account is verified.",
    ar: "حسابك غير موثق من قبل المسؤول. لا يمكنك إنشاء طلب جديد حتى يتم التحقق من حسابك."
  },
  accountNotVerifiedDescription: {
    en: "Your account must be verified by an admin before you can request blood.",
    ar: "يجب أن يتم التحقق من حسابك بواسطة المسؤول قبل أن تتمكن من طلب الدم."
  },
  placeholderFirstName: {
    en: "e.g. Ali",
    ar: "مثال: علي"
  },
  placeholderLastName: {
    en: "e.g. Ahmad",
    ar: "مثال: أحمد"
  },
  placeholderFatherName: {
    en: "e.g. Mohammad",
    ar: "مثال: محمد"
  },
  wholeBlood: {
    en: "Whole Blood",
    ar: "دم كامل"
  },
  plasma: {
    en: "Plasma",
    ar: "بلازما"
  },
  platelets: {
    en: "Platelets",
    ar: "صفائح دم"
  },
  selectHospital: {
    en: "-- Select Hospital --",
    ar: "-- اختر المستشفى --"
  },
  unitsNeeded: {
    en: "Required Blood Units",
    ar: "عدد الوحدات المطلوبة"
  },
  placeholderRelationToPatient: {
    en: "e.g., Father, Mother, Son",
    ar: "مثال: أب، أم، ابن"
  },
  placeholderDescription: {
    en: "Provide details about the medical case or patient (optional)",
    ar: "قدم تفاصيل حول الحالة الطبية أو المريض (اختياري)"
  },

  // pending
  pendingTab: {
    en: "Pending",
    ar: "انتظار التحقق"
  },
  accountsPendingVerification: {
    en: "Accounts pending verification by the admin.",
    ar: "الحسابات التي تنتظر التحقق."
  },
  noPendingAccounts: {
    en: "No accounts pending verification.",
    ar: "لا توجد حسابات تنتظر التحقق."
  },
  type: {
    en: "Type",
    ar: "النوع"
  },
  registrationDate: {
    en: "Registration Date",
    ar: "تاريخ التسجيل"
  },
  verify: {
    en: "Verify",
    ar: "التحقق الآن"
  },

  // User Types & Tabs
  donors: {
    en: "Donors Portal",
    ar: "بوابة المتبرعين"
  },
  requesters: {
    en: "Blood Requests",
    ar: "طلبات الدم"
  },
  hospitals: {
    en: "Hospitals Network",
    ar: "شبكة المستشفيات"
  },
  guestView: {
    en: "Home / Seek Blood",
    ar: "الرئيسية / طلب دم"
  },

  // Role Labels
  role_donor: {
    en: "Registered Donor",
    ar: "متبرع مسجل"
  },
  role_requester: {
    en: "Requester / Patient Relation",
    ar: "طالب دم / ممثل مريض"
  },
  role_hospital: {
    en: "Hospital Representative",
    ar: "مندوب مستشفى"
  },
  role_super_admin: {
    en: "Super Admin",
    ar: "مسؤول عام"
  },

  // Form Labels
  name: {
    en: "Full Name",
    ar: "الاسم الكامل"
  },
  bloodType: {
    en: "Blood Type",
    ar: "فصيلة الدم"
  },
  phone: {
    en: "Contact Number",
    ar: "رقم الهاتف"
  },
  hospitalName: {
    en: "Hospital Name",
    ar: "اسم المستشفى"
  },
  unitsNeeded: {
    en: "Required Blood Units",
    ar: "عدد الوحدات المطلوبة"
  },
  description: {
    en: "Medical Case / Patient Details (Optional)",
    ar: "حالة المريض / تفاصيل طبية (اختياري)"
  },
  submit: {
    en: "Submit",
    ar: "إرسال"
  },
  submitting: {
    en: "Submitting...",
    ar: "جارٍ الإرسال..."
  },
  successMsg: {
    en: "Operation completed successfully!",
    ar: "تمت العملية بنجاح!"
  },

  logout: {
    en: "Sign Out",
    ar: "تسجيل الخروج"
  },

  // PWA & Notifications
  installPWA: {
    en: "Install Our App",
    ar: "ثبّت التطبيق"
  },
  pwaInstalled: {
    en: "App Installed",
    ar: "تم تثبيت التطبيق"
  },
  pwaRequirementsMet: {
    en: "Get offline access and faster loading",
    ar: "احصل على وصول بدون إنترنت وتحميل أسرع"
  },

  // Notification Permissions
  notificationNotSupported: {
    en: "Notifications are not supported on this device",
    ar: "الإشعارات غير مدعومة على هذا الجهاز"
  },
  enableNotifications: {
    en: "Enable Notifications",
    ar: "تفعيل الإشعارات"
  },
  notificationDescription: {
    en: "Get notified about new blood requests and updates",
    ar: "تلقى إشعارات حول طلبات الدم الجديدة والتحديثات"
  },

  // footer
  allRightsReserved: {
    en: "© Lebanese Succor Association. All rights reserved",
    ar: "© جمعية الإسعاف اللبنانية. جميع الحقوق محفوظة"
  },

  // Session Expiration
  sessionAboutToExpire: {
    en: "Session About to Expire",
    ar: "جلستك على وشك الانتهاء"
  },
  yourSessionHasExpired: {
    en: "Your session has expired. Please sign in again.",
    ar: "انتهت جلستك. يرجى تسجيل الدخول مرة أخرى."
  },
  yourSessionWillExpireIn: {
    en: "Your session will expire in:",
    ar: "ستنتهي جلستك في:"
  },
  sessionExpired: {
    en: "Session Expired",
    ar: "انتهت الجلسة"
  },
  remainingTime: {
    en: "remaining",
    ar: "متبقي"
  },
  refreshSession: {
    en: "Refresh Session",
    ar: "تحديث الجلسة"
  },
  refreshYourSessionToStayLogged: {
    en: "Click \"Refresh Session\" to stay logged in",
    ar: "انقر على \"تحديث الجلسة\" للبقاء مسجل الدخول"
  },
  keepMeSignedIn: {
    en: "Keep Me Signed In",
    ar: "إبقني مسجل الدخول"
  },
  enableKeepMeSignedInToStayLogged: {
    en: "Enable \"Keep Me Signed In\" to stay logged in for 30 days",
    ar: "فعّل \"إبقني مسجل الدخول\" للبقاء مسجل الدخول لمدة 30 يوم"
  },
  dateOfBirth: {
    en: "Date of Birth",
    ar: "تاريخ الميلاد",
  },

  biologicalSex: {
    en: "Biological Sex",
    ar: "الجنس البيولوجي",
  },

  selectBiologicalSex: {
    en: "Select",
    ar: "اختر",
  },

  male: {
    en: "Male",
    ar: "ذكر",
  },

  female: {
    en: "Female",
    ar: "أنثى",
  },

  eligibilityInformationRequired: {
    en: "Date of birth and biological sex are required to calculate donation-history limits.",
    ar: "تاريخ الميلاد والجنس البيولوجي مطلوبان لحساب حدود سجل التبرع.",
  },

  completeRequiredInformation: {
    en: "Complete Your Information",
    ar: "استكمال معلوماتك",
  },

  completeRequiredInformationDescription: {
    en: "Some required account information is missing.",
    ar: "بعض معلومات الحساب المطلوبة غير مكتملة.",
  },

  profileCompletionApprovalNotice: {
    en: "Submit the missing information to continue. The changes will be sent to the administrator for review.",
    ar: "أدخل المعلومات الناقصة للمتابعة. سيتم إرسال التغييرات إلى المسؤول للمراجعة.",
  },

  requiredProfileInformationMissing: {
    en: "Please complete all required fields.",
    ar: "يرجى استكمال جميع الحقول المطلوبة.",
  },

  profileCompletionFailed: {
    en: "Could not submit the required information.",
    ar: "تعذر إرسال المعلومات المطلوبة.",
  },

  submitRequiredInformation: {
    en: "Submit Information",
    ar: "إرسال المعلومات",
  },

  submittingProfileInformation: {
    en: "Submitting...",
    ar: "جارٍ الإرسال...",
  },

  selectOption: {
    en: "Select",
    ar: "اختر",
  },
  accountVerification: {
    en: "Account Verification",
    ar: "توثيق الحساب",
  },

  profileChangesPending: {
    en: "Profile Changes Pending Review",
    ar: "تعديلات الملف بانتظار المراجعة",
  },

  profileChangesPendingDescription: {
    en: "Your account remains verified. The submitted profile changes are waiting for administrator review.",
    ar: "يبقى حسابك موثقاً، والتعديلات المرسلة على الملف الشخصي بانتظار مراجعة المسؤول.",
  },

  pendingFields: {
    en: "Pending fields",
    ar: "الحقول قيد المراجعة",
  },

  dateFormatHint: {
    en: "Format: DD/MM/YYYY",
    ar: "الصيغة: يوم/شهر/سنة",
  },

  invalidDateFormat: {
    en: "Enter a valid date using DD/MM/YYYY.",
    ar: "أدخل تاريخاً صحيحاً بالصيغة يوم/شهر/سنة.",
  },

  notProvided: {
    en: "Not provided",
    ar: "غير متوفر",
  },


  platformDonationAvailable: {
    en: "You may respond to this donation request",
    ar: "يمكنك الاستجابة لطلب التبرع هذا",
  },

  platformDonationUnavailable: {
    en: "You cannot respond to this donation request currently",
    ar: "لا يمكنك الاستجابة لطلب التبرع هذا حالياً",
  },

  notPlatformEligible: {
    en: "You do not currently meet the platform requirements for this request.",
    ar: "لا تستوفي حالياً متطلبات المنصة لهذا الطلب.",
  },

  eligibilityInformationUnavailable: {
    en: "Eligibility information is unavailable. Refresh the page and try again.",
    ar: "معلومات الأهلية غير متاحة. حدّث الصفحة وحاول مجدداً.",
  },

  eligibilityAccountNotVerified: {
    en: "Your account must be verified by the administrator first.",
    ar: "يجب توثيق حسابك من المسؤول أولاً.",
  },

  eligibilityAccountDeferred: {
    en: "Your account is administratively restricted.",
    ar: "يوجد تقييد إداري على حسابك.",
  },

  eligibilityProfileIncomplete: {
    en: "Complete the required profile information first.",
    ar: "أكمل معلومات الملف المطلوبة أولاً.",
  },

  eligibilityAgeOutOfRange: {
    en: "Your age is outside the platform's 18–65 matching range.",
    ar: "عمرك خارج نطاق المطابقة المعتمد في المنصة من 18 إلى 65 سنة.",
  },

  eligibilityBloodTypeIncompatible: {
    en: "Your blood type is not a preliminary match for this request type.",
    ar: "فئة دمك غير مطابقة أولياً لهذا النوع من الطلبات.",
  },

  eligibilityWholeBloodCooldown: {
    en: "The whole-blood waiting period is still active.",
    ar: "فترة الانتظار الخاصة بالدم الكامل ما زالت مستمرة.",
  },

  eligibilityWholeBloodAnnualLimit: {
    en: "The rolling annual whole-blood limit has been reached.",
    ar: "تم بلوغ الحد السنوي المتحرك لتبرعات الدم الكامل.",
  },

  eligibilityPlateletCooldown: {
    en: "The 48-hour platelet waiting period is still active.",
    ar: "فترة انتظار الصفائح الدموية البالغة 48 ساعة ما زالت مستمرة.",
  },

  eligibilityPlateletWeeklyLimit: {
    en: "The rolling weekly platelet limit has been reached.",
    ar: "تم بلوغ الحد الأسبوعي المتحرك لتبرعات الصفائح.",
  },

  eligibilityPlateletAnnualLimit: {
    en: "The rolling annual platelet limit has been reached.",
    ar: "تم بلوغ الحد السنوي المتحرك لتبرعات الصفائح.",
  },

  eligibilityRecentWholeBlood: {
    en: "A recent whole-blood donation temporarily blocks this request type.",
    ar: "يوجد تبرع حديث بالدم الكامل يمنع هذا النوع من الطلبات مؤقتاً.",
  },

  eligibilityPlasmaCooldown: {
    en: "The plasma waiting period is still active.",
    ar: "فترة الانتظار الخاصة بالبلازما ما زالت مستمرة.",
  },

  eligibilityInvalidDonationType: {
    en: "This request has an unsupported donation type.",
    ar: "نوع التبرع في هذا الطلب غير مدعوم.",
  },


  waitingPeriodActive: {
    en: "Waiting Period Active",
    ar: "فترة الانتظار نشطة",
  },

  timeRemaining: {
    en: "Time remaining",
    ar: "الوقت المتبقي",
  },

  day: {
    en: "day",
    ar: "يوم",
  },

  days: {
    en: "days",
    ar: "أيام",
  },

  canDonateAgainStarting: {
    en: "You can donate again starting",
    ar: "يمكنك التبرع مجدداً ابتداءً من",
  },

  cannotDonateDuringWaitingPeriod: {
    en: "You cannot respond to this donation request until the waiting period ends.",
    ar: "لا يمكنك الاستجابة لطلب التبرع هذا حتى انتهاء فترة الانتظار.",
  },

  donationCurrentlyUnavailable: {
    en: "Donation Currently Unavailable",
    ar: "التبرع غير متاح حالياً",
  },

  donationInformation: {
    en: "Donation Information",
    ar: "معلومات التبرع",
  },

  donationMatchingDisclaimer: {
    en: "Matching is based on account verification, age, blood type, and recorded donation history. The hospital performs all medical tests and makes the final donation decision.",
    ar: "تعتمد المطابقة على توثيق الحساب والعمر وفئة الدم وسجل التبرعات المسجل. يجري المستشفى جميع الفحوص الطبية ويتخذ القرار النهائي بشأن التبرع.",
  },

  donationAvailability: {
    en: "Donation Availability",
    ar: "إمكانية التبرع",
  },

  donationAvailabilityDescription: {
    en: "Availability is calculated from your verified account information and recorded donation history.",
    ar: "يتم حساب إمكانية التبرع اعتماداً على معلومات حسابك الموثقة وسجل التبرعات المسجل.",
  },

  availableBasedOnRecords: {
    en: "Available based on recorded information",
    ar: "متاح وفقاً للمعلومات المسجلة",
  },

  wholeBlood: {
    en: "Whole Blood",
    ar: "الدم الكامل",
  },

  platelets: {
    en: "Platelets",
    ar: "الصفائح الدموية",
  },

  plasma: {
    en: "Plasma",
    ar: "البلازما",
  },

  pendingReview: {
    en: "Pending Review",
    ar: "بانتظار المراجعة",
  },

  alreadyAssignedToRequest: {
    en: "You are already assigned to this request.",
    ar: "أنت مسجل مسبقاً لهذا الطلب.",
  },

  requestNoLongerActive: {
    en: "This donation request is no longer active.",
    ar: "طلب التبرع هذا لم يعد نشطاً.",
  },

  noUnitsRemaining: {
    en: "No units remain available for this request.",
    ar: "لم تعد هناك وحدات متاحة لهذا الطلب.",
  },

  selectedUnitsExceedAvailable: {
    en: "The selected number of units exceeds the available units.",
    ar: "عدد الوحدات المحدد أكبر من العدد المتاح.",
  },

  failedToAssignRequest: {
    en: "Failed to register for this donation request.",
    ar: "تعذر التسجيل لطلب التبرع هذا.",
  },

  platformEligibilityDisclaimer: {
    en: "Platform eligibility is based only on account verification, age, blood type, and recorded donation history. The hospital performs all medical tests and makes the final donation decision.",
    ar: "تعتمد أهلية المنصة فقط على توثيق الحساب والعمر وفئة الدم وسجل التبرعات المسجل. يجري المستشفى جميع الفحوص الطبية ويتخذ القرار النهائي بشأن التبرع.",
  },

  whyAreYouHereToday: {
    en: "What would you like to do?",
    ar: "ماذا تريد أن تفعل؟",
  },

  chooseDonorIntentDescription: {
    en: "Choose how you want to use the system during this visit.",
    ar: "اختر كيف تريد استخدام النظام خلال هذه الزيارة.",
  },

  iWantToDonate: {
    en: "I Want to Donate",
    ar: "أريد التبرع",
  },

  iWantToDonateDescription: {
    en: "View potentially compatible blood requests and respond to a requester.",
    ar: "عرض طلبات الدم المتوافقة مبدئياً والاستجابة لأحد طالبي الدم.",
  },

  viewDonationRequests: {
    en: "View donation requests",
    ar: "عرض طلبات التبرع",
  },

  iWantToRequestBlood: {
    en: "I Want to Request Blood",
    ar: "أريد طلب دم",
  },

  iWantToRequestBloodDescription: {
    en: "Create a request so potentially compatible donors can find and respond to it.",
    ar: "إنشاء طلب ليتمكن المتبرعون المتوافقون مبدئياً من العثور عليه والاستجابة له.",
  },

  createBloodRequest: {
    en: "Create a blood request",
    ar: "إنشاء طلب دم",
  },

  rememberMyPurpose: {
    en: "Remember my choice on this device",
    ar: "تذكر اختياري على هذا الجهاز",
  },

  intentScreenDisclaimer: {
    en: "The system connects requesters with potential donors. All donation procedures, medical tests, and final decisions take place at the hospital.",
    ar: "يربط النظام طالبي الدم بالمتبرعين المحتملين. تتم جميع إجراءات التبرع والفحوص الطبية والقرارات النهائية في المستشفى.",
  },

  changePurpose: {
    en: "Change purpose",
    ar: "تغيير سبب الدخول",
  },

  signingOut: {
    en: "Signing out...",
    ar: "جارٍ تسجيل الخروج..."
  },

  accessDenied: {
    en: "Access Denied",
    ar: "الوصول غير مسموح"
  },

  accessDeniedDescription: {
    en: "You do not have permission to access this page.",
    ar: "ليس لديك صلاحية للوصول إلى هذه الصفحة."
  },

  backToDashboard: {
    en: "Back to Dashboard",
    ar: "العودة إلى لوحة التحكم"
  },

  failedToSavePurpose: {
    en: "Your selected purpose could not be saved. Please try again.",
    ar: "تعذر حفظ سبب الدخول المحدد. يرجى المحاولة مجدداً."
  },

  assignmentCancelledSuccessfully: {
    en: "Assignment cancelled successfully.",
    ar: "تم إلغاء التعيين بنجاح."
  },
  otherHospital: {
    en:
      "Other hospital (not listed)",
    ar:
      "مستشفى آخر (غير موجود في القائمة)",
  },

  customHospitalName: {
    en:
      "Hospital name",
    ar:
      "اسم المستشفى",
  },

  customHospitalAddress: {
    en:
      "Hospital address",
    ar:
      "عنوان المستشفى",
  },

  customHospitalNamePlaceholder: {
    en:
      "Enter the hospital name",
    ar:
      "أدخل اسم المستشفى",
  },

  customHospitalAddressPlaceholder: {
    en:
      "Enter the complete hospital address",
    ar:
      "أدخل العنوان الكامل للمستشفى",
  },

  customHospitalNotice: {
    en:
      "This hospital is not currently registered. Its information will be reviewed with the blood request and will not be added automatically to the hospital database.",
    ar:
      "هذا المستشفى غير مسجل حالياً. ستتم مراجعة معلوماته مع طلب الدم ولن تتم إضافته تلقائياً إلى قاعدة بيانات المستشفيات.",
  },

  registeredHospitalRequired: {
    en:
      "Please select a registered hospital or choose Other hospital.",
    ar:
      "يرجى اختيار مستشفى مسجل أو اختيار مستشفى آخر.",
  },

  customHospitalDetailsRequired: {
    en:
      "The hospital name and complete address are required.",
    ar:
      "اسم المستشفى والعنوان الكامل مطلوبان.",
  },

  invalidUnitsNeeded: {
    en:
      "The required units must be between 1 and 50.",
    ar:
      "يجب أن يكون عدد الوحدات المطلوبة بين 1 و50.",
  },

  requestSubmittedForApproval: {
    en:
      "Your blood request was submitted for administrator approval.",
    ar:
      "تم إرسال طلب الدم لموافقة المسؤول.",
  },

  requestSubmissionFailed: {
    en:
      "Failed to submit the blood request.",
    ar:
      "تعذر إرسال طلب الدم.",
  },

  requiredUnitsPlaceholder: {
    en:
      "Enter required units (1–50)",
    ar:
      "أدخل عدد الوحدات المطلوبة (1–50)",
  },

  completeRequiredFields: {
    en:
      "Complete all required fields before submitting.",
    ar:
      "أكمل جميع الحقول المطلوبة قبل الإرسال.",
  },

  transportationAvailability: {
    en:
      "Transportation availability",
    ar:
      "توفر المواصلات",
  },

  transportationAvailabilityDescription: {
    en:
      "Can transportation to the hospital be arranged for the donor?",
    ar:
      "هل يمكن تأمين المواصلات للمتبرع إلى المستشفى؟",
  },

  transportationAvailable: {
    en:
      "Transportation is available",
    ar:
      "المواصلات متوفرة",
  },

  transportationNotAvailable: {
    en:
      "Transportation is not available",
    ar:
      "المواصلات غير متوفرة",
  },

  transportationAvailableDetail: {
    en:
      "The requester can help arrange transportation to the hospital.",
    ar:
      "يمكن لطالب الدم المساعدة في تأمين المواصلات إلى المستشفى.",
  },

  transportationNotAvailableDetail: {
    en:
      "The donor must arrange their own transportation to the hospital.",
    ar:
      "يجب على المتبرع تأمين المواصلات إلى المستشفى.",
  },

  bloodRequestApprovals: {
    en:
      "Blood Request Approvals",
    ar:
      "الموافقة على طلبات الدم",
  },

  noPendingBloodRequests: {
    en:
      "No blood requests are awaiting approval.",
    ar:
      "لا توجد طلبات دم بانتظار الموافقة.",
  },

  requestApprovalsLoadFailed: {
    en:
      "Failed to load pending blood requests.",
    ar:
      "تعذر تحميل طلبات الدم المعلقة.",
  },

  requestApprovalActionFailed: {
    en:
      "Failed to process the blood request.",
    ar:
      "تعذرت معالجة طلب الدم.",
  },

  requestRejectionReasonPrompt: {
    en:
      "Enter the reason for rejecting this blood request:",
    ar:
      "أدخل سبب رفض طلب الدم:",
  },

  rejectionReasonRequired: {
    en:
      "A rejection reason is required.",
    ar:
      "سبب الرفض مطلوب.",
  },

  customHospitalRequiresReview: {
    en:
      "Custom hospital requires review",
    ar:
      "مستشفى مضاف يدوياً ويحتاج إلى المراجعة",
  },

  reviewAndAddHospital: {
    en:
      "Review and add hospital",
    ar:
      "مراجعة وإضافة المستشفى",
  },

  reviewCustomHospital: {
    en:
      "Review custom hospital",
    ar:
      "مراجعة المستشفى المضاف يدوياً",
  },

  requesterContactInformation: {
    en:
      "Requester contact information",
    ar:
      "معلومات التواصل مع طالب الدم",
  },

  pendingCustomHospitals: {
    en:
      "Hospitals Pending",
    ar:
      "المستشفيات المضافة",
  },

  noPendingCustomHospitals: {
    en:
      "No custom hospitals require completion.",
    ar:
      "لا توجد مستشفيات مضافة تحتاج إلى إكمال.",
  },

  requestsReadyForApproval: {
    en:
      "Requests Ready for Approval",
    ar:
      "طلبات جاهزة للموافقة",
  },

  noRequestsReadyForApproval: {
    en:
      "No blood requests are ready for approval.",
    ar:
      "لا توجد طلبات دم جاهزة للموافقة.",
  },

  allHospitalFieldsRequired: {
    en:
      "Hospital name, location, phone number and address are required.",
    ar:
      "اسم المستشفى والمنطقة ورقم الهاتف والعنوان مطلوبة.",
  },

  myBloodRequests: {
    en: "My Blood Requests",
    ar: "طلبات الدم الخاصة بي",
  },

  myBloodRequestsDescription: {
    en: "Follow the approval and completion status of the blood requests you created.",
    ar: "تابع حالة الموافقة والتنفيذ لطلبات الدم التي أنشأتها.",
  },

  requestCount: {
    en: "request(s)",
    ar: "طلب",
  },

  noMyBloodRequests: {
    en: "You have not created any blood requests.",
    ar: "لم تقم بإنشاء أي طلب دم.",
  },

  noMyBloodRequestsDescription: {
    en: "Requests you create will appear here with their approval status.",
    ar: "ستظهر هنا الطلبات التي تنشئها مع حالة الموافقة عليها.",
  },

  myRequestsLoadFailed: {
    en: "Failed to load your blood requests.",
    ar: "تعذر تحميل طلبات الدم الخاصة بك.",
  },

  awaitingAdminApproval: {
    en: "Awaiting administrator approval",
    ar: "بانتظار موافقة المسؤول",
  },

  requestApproved: {
    en: "Request approved",
    ar: "تمت الموافقة على الطلب",
  },

  requestRejected: {
    en: "Request rejected",
    ar: "تم رفض الطلب",
  },

  waitingForHospitalReview: {
    en: "The custom hospital must be reviewed and completed before the request can be approved.",
    ar: "يجب مراجعة بيانات المستشفى المضاف واستكمالها قبل الموافقة على الطلب.",
  },

  waitingForRequestApproval: {
    en: "This request is waiting for administrator approval and is not visible to donors yet.",
    ar: "هذا الطلب بانتظار موافقة المسؤول ولم يظهر للمتبرعين بعد.",
  },

  viewRequestDetails: {
    en: "View request details",
    ar: "عرض تفاصيل الطلب",
  },

  previous: {
    en: "Previous",
    ar: "السابق",
  },

  next: {
    en: "Next",
    ar: "التالي",
  },

  retry: {
    en: "Retry",
    ar: "إعادة المحاولة",
  },

  approved: {
    en: "Approved",
    ar: "موافق عليه",
  },

  rejected: {
    en: "Rejected",
    ar: "مرفوض",
  },

  editBloodRequest: {
    en: "Edit Blood Request",
    ar: "تعديل طلب الدم",
  },

  editBloodRequestDescription: {
    en: "Submit corrected request information for administrator approval.",
    ar: "أرسل معلومات الطلب المصححة لموافقة المسؤول.",
  },

  requestEditApprovalNotice: {
    en: "The current request will remain unchanged until an administrator approves these changes.",
    ar: "سيبقى الطلب الحالي دون تغيير حتى يوافق المسؤول على هذه التعديلات.",
  },

  submitChanges: {
    en: "Submit Changes",
    ar: "إرسال التعديلات",
  },

  editRequest: {
    en: "Edit Request",
    ar: "تعديل الطلب",
  },

  submitNewEdit: {
    en: "Submit New Edit",
    ar: "إرسال تعديل جديد",
  },

  requestEditSubmissionFailed: {
    en: "Failed to submit the request changes.",
    ar: "تعذر إرسال تعديلات الطلب.",
  },

  requestEditPending: {
    en: "Changes awaiting approval",
    ar: "التعديلات بانتظار الموافقة",
  },

  requestEditPendingDescription: {
    en: "Your current request remains active with its existing information until the changes are approved.",
    ar: "يبقى طلبك الحالي فعالاً بمعلوماته الحالية حتى تتم الموافقة على التعديلات.",
  },

  requestEditRejected: {
    en: "Request changes rejected",
    ar: "تم رفض تعديلات الطلب",
  },

  requestEditAlreadyPending: {
    en: "An edit request is already awaiting administrator approval.",
    ar: "يوجد تعديل بانتظار موافقة المسؤول.",
  },

  requestEditBlockedByAssignments: {
    en: "This request cannot be edited because donors are already assigned.",
    ar: "لا يمكن تعديل هذا الطلب لوجود متبرعين معينين عليه.",
  },

  requestEditBlockedByDeletion: {
    en: "This request has a pending cancellation request.",
    ar: "يوجد طلب إلغاء معلق لهذا الطلب.",
  },

  requestEditApprovals: {
    en: "Request Edit Approvals",
    ar: "الموافقة على تعديلات الطلبات",
  },

  requestEditsLoadFailed: {
    en: "Failed to load pending request edits.",
    ar: "تعذر تحميل تعديلات الطلبات المعلقة.",
  },

  noPendingRequestEdits: {
    en: "No blood request edits are awaiting approval.",
    ar: "لا توجد تعديلات طلبات دم بانتظار الموافقة.",
  },

  confirmApproveRequestEdit: {
    en: "Approve and apply these request changes?",
    ar: "هل تريد الموافقة على هذه التعديلات وتطبيقها؟",
  },

  requestEditRejectionPrompt: {
    en: "Enter the reason for rejecting these request changes:",
    ar: "أدخل سبب رفض تعديلات الطلب:",
  },

  requestEditActionFailed: {
    en: "Failed to process the request edit.",
    ar: "تعذرت معالجة تعديل الطلب.",
  },

  field: {
    en: "Field",
    ar: "الحقل",
  },

  currentValue: {
    en: "Current Value",
    ar: "القيمة الحالية",
  },

  requestedValue: {
    en: "Requested Value",
    ar: "القيمة المطلوبة",
  },

  close: {
    en: "Close",
    ar: "إغلاق",
  },
};
