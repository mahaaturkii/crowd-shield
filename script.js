// Crowd Shield - prototype
// Hackathon: Insurance Hackathon 2026

// all UI texts [arabic, english]
const TEXTS = {
  brand: ["درع الحشود", "Crowd Shield"],
  tagline: ["نتنبأ بالخطر قبل وقوعه", "We predict risk before it happens"],
  orgLoginT: ["تسجيل دخول مديري الفعاليات", "Event manager sign in"],
  username: ["اسم المستخدم", "Username"],
  usernamePh: ["اسم المستخدم أو البريد الإلكتروني", "Username or email"],
  password: ["كلمة المرور", "Password"],
  password2: ["تأكيد كلمة المرور", "Confirm password"],
  notRobot: ["أنا لست روبوتًا", "I'm not a robot"],
  robotErr: ["يرجى التأكيد أنك لست روبوتًا", "Please confirm you are not a robot"],
  noAccount: ["ليس لديك حساب؟", "No account?"],
  registerLink: ["تسجيل جديد كمدير فعالية", "Register as an event manager"],
  registerT: ["تسجيل مدير فعالية جديد", "New event manager registration"],
  fullName: ["الاسم الكامل", "Full name"],
  email: ["البريد الإلكتروني", "Email"],
  passErr: ["كلمتا المرور غير متطابقتين", "Passwords do not match"],
  createAcc: ["إنشاء الحساب", "Create account"],
  haveAccount: ["لديك حساب؟", "Have an account?"],
  loginLink: ["تسجيل الدخول", "Sign in"],
  otpT: ["التحقق من رقم الجوال", "Verify your mobile number"],
  otpS: ["أدخل رمز التحقق المرسل إلى جوالك", "Enter the code sent to your phone"],
  verifyBtn: ["تحقق ودخول", "Verify and continue"],
  resend: ["إعادة إرسال الرمز", "Resend code"],
  otpResent: ["تم إرسال رمز جديد ✓", "New code sent ✓"],
  adminT: ["دخول شركات التأمين (مسؤول النظام)", "Insurer sign in (admin)"],
  adminUser: ["البريد الإلكتروني للمسؤول", "Admin email"],
  adminBtn: ["دخول شركات التأمين", "Insurer sign in"],
  backOrg: ["العودة لدخول مديري الفعاليات", "Back to event manager sign in"],
  insurer: ["شركة تأمين", "Insurance company"],
  organizer: ["مدير الفعالية", "Event manager"],
  phone: ["رقم الجوال", "Mobile number"],
  otp: ["رمز التحقق", "Verification code"],
  enter: ["دخول", "Sign in"],
  demoNote: ["نموذج أولي – بيانات تجريبية", "Prototype – demo data"],
  logout: ["تسجيل خروج", "Log out"],
  roleOrg: ["مدير الفعالية", "Event manager"],
  roleIns: ["شركة التأمين الوطنية", "National Insurance Co."],
  byIns: ["مقدّمة لك من شركة التأمين الوطنية", "Provided to you by National Insurance Co."],
  byInsSub: [
    "شريكك في تقليل المخاطر",
    "Your partner in reducing risk",
  ],
  orgK: ["لوحة مدير الفعالية", "EVENT MANAGER"],
  myEvents: ["فعالياتي", "My events"],
  newEvent: ["+ فعالية جديدة", "+ New event"],
  att: ["الحضور", "Attendees"],
  high: ["خطر عالي", "High risk"],
  mid: ["انتباه", "Attention"],
  low: ["آمن", "Safe"],
  riskScore: ["درجة الخطر", "Risk score"],
  setupT: ["تجهيز الفعالية", "Event setup"],
  setupS: [
    "أدخل بيانات فعاليتك ومخطط الموقع، والمنصة تتكفل بالباقي",
    "Enter your event details and venue plan – the platform does the rest",
  ],
  evInfo: ["بيانات الفعالية", "Event details"],
  evName: ["اسم الفعالية", "Event name"],
  evType: ["نوع الفعالية", "Event type"],
  evDate: ["التاريخ والوقت", "Date & time"],
  evPeople: ["عدد الحضور المتوقع", "Expected attendees"],
  riskAct: ["أنشطة عالية الخطورة", "High-risk activities"],
  ra1: ["ألعاب نارية", "Fireworks"],
  ra2: ["منطقة وقوف أمام المسرح", "Standing area in front of stage"],
  ra3: ["أنشطة خطرة / رياضات", "Dangerous activities / sports"],
  venue: ["مخطط الموقع", "Venue plan"],
  upload: ["ارفع مخطط الموقع", "Upload venue plan"],
  gates: ["البوابات", "Gates"],
  gate: ["البوابة", "Gate"],
  cap: ["الطاقة / دقيقة", "Capacity / min"],
  backup: ["احتياط", "Backup"],
  startSim: ["ابدأ المحاكاة", "Start simulation"],
  back: ["رجوع", "Back"],
  simT: ["المحاكاة والتنبؤ", "Simulation & prediction"],
  simS: [
    "محاكاة دخول الحضور حسب البوابات وتوزيع التذاكر",
    "Simulating attendee entry by gates and ticket distribution",
  ],
  lgSafe: ["آمن", "Safe"],
  lgMid: ["انتباه", "Attention"],
  lgHigh: ["خطر", "Danger"],
  density: ["أعلى كثافة", "Peak density"],
  perM2: ["شخص/م²", "ppl/m²"],
  evac: ["وقت الإخلاء المتوقع", "Expected evacuation time"],
  min: ["دقيقة", "min"],
  choke: ["نقطة الاختناق", "Choke point"],
  past: ["مقارنة مع 3 فعاليات سابقة في نفس الموقع", "Compared with 3 past events at this venue"],
  lastYear: ["2026", "2026"],
  now: ["الحالية", "Now"],
  pastNote: [
    "هذي الفعالية أعلى كثافة من الفعاليات السابقة – المقارنة تظهر عند توفر بيانات فعاليات سابقة للموقع",
    "Denser than past events – shown when past data for the venue is available",
  ],
  showRes: ["عرض النتيجة", "Show results"],
  replay: ["أعد المحاكاة", "Replay"],
  gate3: ["البوابة 3", "Gate 3"],
  resT: ["النتيجة والحلول", "Results & solutions"],
  premium: ["القسط التقديري", "Estimated premium"],
  sar: ["ريال", "SAR"],
  saved: ["وفّرت من القسط التقديري", "Saved from estimated premium"],
  fixesT: ["الحلول المقترحة", "Suggested solutions"],
  apply: ["طبّق", "Apply"],
  applied1: ["تم ✓", "Done ✓"],
  f1: ["فتح بوابة احتياط", "Open a backup gate"],
  f1d: ["تخفف الضغط عن البوابة 3 بنسبة 35%", "Relieves Gate 3 pressure by 35%"],
  f2: ["توزيع البوابات على التذاكر", "Assign gates on tickets"],
  f2d: ["كل زائر يعرف بوابته قبل يوصل", "Every visitor knows their gate before arriving"],
  f3: ["زيادة فرق التنظيم عند البوابة 3", "More stewards at Gate 3"],
  f3d: ["تسريع الدخول وتنظيم الطابور", "Faster entry and organized queues"],
  f4: ["تقسيم أوقات الدخول", "Staggered entry times"],
  f4d: ["دخول على دفعات كل 15 دقيقة", "Entry in waves every 15 minutes"],
  sendRep: ["أرسل التقرير لشركة التأمين", "Send report to insurer"],
  viewRep: ["عرض التقرير", "View report"],
  repDocT: ["تقرير تقييم مخاطر الفعالية", "Event risk assessment report"],
  repDocNote: [
    "الأرقام في هذا النموذج الأولي توضيحية، وتُعاير لاحقًا مع شركات التأمين وبيانات فعلية.",
    "Figures in this prototype are illustrative and will be calibrated with insurers and real data.",
  ],
  print: ["طباعة / حفظ PDF", "Print / save PDF"],
  current: ["الحالي", "Current"],
  improved: ["بعد التحسين", "After improvements"],
  rAction: ["الإجراءات المطبّقة", "Applied actions"],
  rNone: ["لا يوجد بعد", "None yet"],
  repSent: ["تم إرسال التقرير لشركة التأمين ✓", "Report sent to insurer ✓"],
  viewAlloc: ["عرض توزيع البوابات", "View gate allocation"],
  eventDay: ["يوم الفعالية", "Event day"],
  allocT: ["توزيع البوابات على التذاكر", "Gate allocation on tickets"],
  allocS: [
    "نوزع التذاكر على البوابات حسب طاقة كل بوابة عشان ما تزحم وحدة",
    "Tickets are split by each gate's capacity so no gate gets overloaded",
  ],
  tickets: ["التذاكر المخصصة", "Assigned tickets"],
  share: ["النسبة", "Share"],
  allocNote: [
    "البوابة 3 قريبة من المواقف فكانت تستقبل أغلب الناس – الحين حصتها حسب طاقتها بس",
    "Gate 3 is near parking and used to get most people – now it only gets its capacity share",
  ],
  digTicket: ["تذكرة رقمية", "Digital ticket"],
  seat: ["المقعد", "Seat"],
  yourGate: ["بوابتك", "Your gate"],
  useGate: ["ادخل من بوابتك لتجنب الزحام", "Enter through your gate to avoid crowding"],
  liveT: ["المراقبة يوم الفعالية", "Event-day monitoring"],
  liveS: [
    "نقارن التذاكر المخصصة لكل بوابة بالتنبؤ اللحظي",
    "Comparing each gate's assigned tickets with the live prediction",
  ],
  exp: ["التذاكر المخصصة (الحد الأعلى)", "Assigned tickets (max)"],
  act: ["التنبؤ", "Prediction"],
  alertT: ["⚠️ البوابة 3 وصلت إلى الحد الأعلى", "⚠️ Gate 3 has reached its limit"],
  alertS: ["التنبؤ يساوي التذاكر المخصصة – لا يوجد هامش أمان", "Prediction equals the assigned tickets – no safety margin"],
  okT: ["✓ تم تحويل الزوار للبوابة 1", "✓ Visitors redirected to Gate 1"],
  okS: ["أصبح للبوابة 3 هامش أمان مثل باقي البوابات", "Gate 3 now has a safety margin like the other gates"],
  applyFix: ["طبّق الحل", "Apply fix"],
  forecastT: ["توقع الكثافة خلال 15 دقيقة – البوابة 3", "Density forecast, next 15 min – Gate 3"],
  limit: ["الحد الآمن", "Safe limit"],
  privacy: [
    "الكاميرات تعدّ الأشخاص فقط ولا تتعرف على الوجوه، ولا نحفظ أي صور (متوافق مع نظام حماية البيانات الشخصية)",
    "Cameras only count people – no face recognition, no images stored (PDPL compliant)",
  ],
  visitorT: ["جوال الزائر", "Visitor's phone"],
  visitorS: ["يوصل الإشعار للزوار القريبين من البوابة 3", "Sent to visitors near Gate 3"],
  notifTitle: ["⚠️ ازدحام عند بوابتك", "⚠️ Congestion at your gate"],
  notif: ["اذهب للبوابة البديلة رقم 1 🚶 (3 دقائق مشي)", "Go to alternative Gate 1 🚶 (3 min walk)"],
  notifQr: ["امسح الرمز عند البوابة 1 للدخول", "Scan this code at Gate 1 to enter"],
  insK: ["لوحة شركة التأمين", "INSURER DASHBOARD"],
  insT: ["نظرة عامة", "Overview"],
  insS: [
    "عملاؤك وفعالياتهم ودرجة الخطر قبل وبعد التحسينات",
    "Your clients, their events and risk before/after improvements",
  ],
  nav1: ["لوحة التحكم", "Dashboard"],
  nav2: ["الفعاليات", "Events"],
  nav3: ["التقارير", "Reports"],
  nav4: ["المطالبات", "Claims"],
  k1: ["عدد العملاء", "Clients"],
  k2: ["الفعاليات النشطة", "Active events"],
  k2s: ["هذا الشهر", "This month"],
  k3: ["متوسط درجة الخطر", "Average risk score"],
  k3s: ["بعد التحسينات", "after improvements"],
  thisQ: ["هذا الربع", "this quarter"],
  insured: ["الفعاليات المؤمّنة", "Insured events"],
  org: ["مدير الفعالية", "Event manager"],
  event: ["الفعالية", "Event"],
  before: ["قبل", "Before"],
  after: ["بعد", "After"],
  status: ["الحالة", "Status"],
  date: ["التاريخ", "Date"],
  done: ["تم التقييم", "Assessed"],
  wait: ["بانتظار التقرير", "Awaiting report"],
  pending: ["بانتظار", "Pending"],
  oppT: ["فرص جديدة", "New opportunities"],
  oppS: ["فعاليات معلنة لم نرصد لها وثيقة في بياناتنا", "Announced events with no policy found in our data"],
  verify: ["تحتاج تحقق", "Needs verification"],
  contact: ["تواصل مع مدير الفعالية", "Contact event manager"],
  contacted: ["تم إرسال دعوة لمدير الفعالية ✓", "Invitation sent to event manager ✓"],
  repK: ["تقرير المخاطر للمكتتب", "UNDERWRITER RISK REPORT"],
  beforeAfter: ["قبل وبعد التحسينات", "Before & after improvements"],
  applied: ["التحسينات التي طبّقها مدير الفعالية", "Improvements applied by the event manager"],
  evac2: ["وقت الإخلاء", "Evacuation time"],
  uwT: ["قرار المكتتب", "Underwriter decision"],
  decAccept: ["قبول", "Accept"],
  decInspect: ["طلب معاينة ميدانية", "Request site inspection"],
  decReject: ["رفض", "Decline"],
  disc: ["نسبة الخصم (عند القبول)", "Discount % (on acceptance)"],
  inspectDate: ["الموعد المقترح للمعاينة", "Proposed inspection date"],
  rejectReason: ["سبب الرفض", "Reason for declining"],
  rr1: ["مستوى الخطر أعلى من الحد المقبول", "Risk above acceptable level"],
  rr2: ["بيانات الفعالية غير مكتملة", "Incomplete event data"],
  rr3: ["عدم استيفاء اشتراطات السلامة", "Safety requirements not met"],
  noteAccept: [
    "الخصم قرار شركة التأمين وفق معاييرها – المنصة تقدم التقييم فقط",
    "Discounts are the insurer's decision per its criteria – the platform only provides the assessment",
  ],
  noteInspect: [
    "يُكلَّف مختص من شركة التأمين بزيارة الموقع للتحقق من البيانات وإجراءات السلامة قبل إصدار القرار النهائي",
    "An insurer specialist visits the site to verify the data and safety measures before the final decision",
  ],
  noteReject: [
    "يُبلَّغ مدير الفعالية بسبب الرفض، ويمكنه تطبيق حلول إضافية وإعادة إرسال التقرير",
    "The event manager is informed of the reason and can apply more fixes and resubmit the report",
  ],
  sendDec: ["إرسال القرار", "Send decision"],
  sentAccept: ["تم إرسال قرار القبول لمدير الفعالية ✓", "Acceptance sent to the event manager ✓"],
  sentInspect: [
    "تم طلب معاينة ميدانية، وسيتواصل المختص مع مدير الفعالية لتأكيد الموعد ✓",
    "Site inspection requested – the specialist will contact the event manager to confirm ✓",
  ],
  sentReject: ["تم إرسال قرار الرفض لمدير الفعالية مع السبب ✓", "Decline sent to the event manager with the reason ✓"],
  ackT: ["إقرار مدير الفعالية", "Event manager acknowledgement"],
  ackS: [
    "يلزم الإقرار بالبنود التالية لاستيفاء شروط التغطية التأمينية:",
    "The following must be acknowledged to meet the insurance coverage conditions:",
  ],
  ack1: [
    "أقرّ بصحة البيانات المدخلة وسلامة نتائج التنبؤ وعدم التلاعب بها.",
    "I confirm the entered data is accurate and the prediction results have not been tampered with.",
  ],
  ack2: [
    "ألتزم بتوزيع الحضور آليًا على البوابات وفق نتائج التنبؤ والطاقة الاستيعابية لكل بوابة.",
    "I commit to automatically distributing attendees across gates based on the prediction results and each gate's capacity.",
  ],
  ack3: [
    "ألتزم بإدراج رقم البوابة المخصصة آليًا على كل تذكرة بعد إتمام الحجز، دون إتاحة اختيار البوابة أو تغييرها من قبل الحضور.",
    "I commit to automatically printing the assigned gate number on every ticket after booking, without letting attendees choose or change the gate.",
  ],
  payT: ["رسوم معالجة الطلب التأميني", "Insurance application processing fee"],
  payS: [
    "تُسدَّد الرسوم لبدء دراسة الطلب وإجراء المحاكاة وإعداد تقرير المخاطر",
    "The fee starts the review, the simulation and the risk report",
  ],
  paySummary: ["ملخص الطلب", "Order summary"],
  payEvent: ["الفعالية", "Event"],
  payFee: ["رسوم معالجة الطلب", "Processing fee"],
  payVat: ["ضريبة القيمة المضافة (15%)", "VAT (15%)"],
  payTotal: ["الإجمالي", "Total"],
  payMethod: ["وسيلة الدفع", "Payment method"],
  cardName: ["الاسم على البطاقة", "Name on card"],
  cardNo: ["رقم البطاقة", "Card number"],
  cardExp: ["تاريخ الانتهاء", "Expiry date"],
  appleNote: [
    "سيتم توجيهك لإتمام الدفع عبر Apple Pay على جهازك",
    "You will complete the payment with Apple Pay on your device",
  ],
  payBtn: ["ادفع", "Pay"],
  paySecure: ["دفع آمن ومشفّر", "Secure, encrypted payment"],
  payNote: [
    "هذه الرسوم لا تعني الموافقة على التأمين، وفي حال قبول الطلب ستُخصم لاحقًا من قيمة التأمين.",
    "This fee does not mean the insurance is approved. If the application is accepted, it will be deducted from the insurance amount.",
  ],
  paid: ["تمت عملية الدفع بنجاح ✓", "Payment completed ✓"],
  ackOk: ["أوافق وأتابع", "Agree and continue"],
  cancel: ["إلغاء", "Cancel"],
  notes: ["ملاحظات", "Notes"],
  clK: ["المطالبات", "CLAIMS"],
  clT: ["مطالبة تلقائية", "Automatic claim"],
  clS: [
    "لما يتحقق شرط الوثيقة، المنصة تجمع الأدلة وترفع المطالبة بدون أوراق",
    "When a policy condition is met, the platform gathers evidence and files the claim – no paperwork",
  ],
  cond: ["شرط التحقق", "Verification condition"],
  condT: ["إدراج رقم البوابة المخصصة على كل تذكرة (بند الإقرار 3)", "Assigned gate number printed on every ticket (acknowledgement item 3)"],
  policy: ["الوثيقة", "Policy"],
  ev1: ["مهرجان الرياض الموسيقي", "Riyadh Music Festival"],
  trig: ["تم رصد مخالفة للشرط", "Condition breached"],
  trigS: ["18% من التذاكر صدرت دون رقم بوابة، فتجاوزت البوابة 3 الحد المخصص", "18% of tickets had no gate number, so Gate 3 exceeded its limit"],
  evidence: ["الأدلة المجمّعة تلقائيًا", "Automatically collected evidence"],
  time: ["الوقت", "Time"],
  peak: ["أعلى كثافة", "Peak density"],
  progress: ["مراحل المطالبة", "Claim progress"],
  p1: ["رُصد", "Detected"],
  p2: ["جُمعت الأدلة", "Evidence collected"],
  p3: ["أُرسلت", "Submitted"],
  p4: ["قيد المراجعة", "Under review"],
  p5: ["قرار شركة التأمين", "Insurer decision"],
  clDet: ["عرض تفاصيل المطالبة", "View claim details"],
  clOpen: ["رقم المطالبة CL-0921 – قيد المراجعة", "Claim CL-0921 – under review"],
  clNote: [
    "بدل أسابيع من الأوراق، المطالبة جاهزة خلال دقائق",
    "Instead of weeks of paperwork, the claim is ready in minutes",
  ],
  j1: ["بيانات الفعالية", "Event data"],
  j2: ["المحاكاة", "Simulation"],
  j3: ["الحلول المقترحة", "Suggested fixes"],
  j4: ["مدير الفعالية يطبّق", "Event manager applies"],
  j5: ["التقرير يصل للتأمين", "Report reaches insurer"],
  j6: ["قرار المكتتب", "Underwriter decision"],
  j7: ["يوم الفعالية", "Event day"],
  j8: ["المطالبات", "Claims"],
  whoO: ["مدير الفعالية", "EVENT MANAGER"],
  whoI: ["شركة التأمين", "INSURER"],
  whoX: ["بعد الاعتماد", "AFTER APPROVAL"],
  jcap: [
    "رحلة واحدة متصلة: كل خطوة ينفذها مدير الفعالية تظهر لدى شركة التأمين",
    "One connected journey: every event manager step is visible to the insurer",
  ],
  awaitDec: [
    "⏳ تم إرسال التقرير – بانتظار قرار شركة التأمين",
    "⏳ Report sent – awaiting the insurer's decision",
  ],
  j5o: ["إرسال التقرير للتأمين", "Send report to insurer"],
  newRep: ["تقرير جديد", "New report"],
  newRepT: [
    "📩 وصل تقرير مخاطر جديد من شركة صدى للترفيه – مهرجان الرياض الموسيقي",
    "📩 New risk report from Sada Entertainment – Riyadh Music Festival",
  ],
  review: ["مراجعة التقرير", "Review report"],
  qrNote: [
    "رمز QR مشفّر برقم البوابة – يفتح فقط عند بوابتك",
    "QR is encoded with the gate number – it only opens at your gate",
  ],
  pickGate: ["اضغط على أي بوابة لعرض تذكرتها", "Click a gate to preview its ticket"],
  clDisc: [
    "⚖️ رصد الشرط وجمع الأدلة لا يعني الموافقة التلقائية على المطالبة أو التعويض – القرار النهائي لشركة التأمين بعد المراجعة",
    "⚖️ Detecting the condition and collecting evidence does not mean automatic claim approval or payout – the final decision is the insurer's after review",
  ],
  oppDisc: [
    "«تحتاج تحقق» لا تعني إن الفعالية بدون تأمين – ممكن تكون مؤمّنة عند جهة ثانية",
    '"Needs verification" doesn\'t mean the event is uninsured – it may be insured elsewhere',
  ],
  types: [
    ["حفل موسيقي", "مباراة", "معرض", "مؤتمر"],
    ["Concert", "Match", "Exhibition", "Conference"],
  ],
};

// app state
let decision = "accept";
let lang = "ar",
  role = "org",
  reportSent = false,
  curScreen = 1,
  selGate = 2,
  applied = { f1: false, f2: false, f3: false, f4: false },
  liveFixed = false;

// helpers
const $ = (id) => document.getElementById(id);
const t = (k) => (TEXTS[k] ? TEXTS[k][lang === "ar" ? 0 : 1] : k);
const formatNumber = (n) => Math.round(n).toLocaleString("en-US");

// demo data
const EVENTS = [
  {
    n: ["مهرجان الرياض الموسيقي", "Riyadh Music Festival"],
    d: "18/12/2026",
    p: 50000,
    s: 74,
  },
  {
    n: ["مباراة نهائي الكأس", "Cup Final Match"],
    d: "02/01/2027",
    p: 35000,
    s: 58,
  },
  { n: ["معرض الكتاب", "Book Fair"], d: "20/01/2027", p: 12000, s: 31 },
];
const FIXES = [
  ["f1", 15],
  ["f2", 12],
  ["f3", 6],
  ["f4", 4],
];
const GATES = [{ c: 180 }, { c: 150 }, { c: 220 }, { c: 150 }];

// risk score -> level / color
function riskLevel(s) {
  return s >= 65 ? "high" : s >= 40 ? "mid" : "low";
}
function riskBadgeClass(s) {
  return { high: "b-red", mid: "b-yel", low: "b-grn" }[riskLevel(s)];
}
function riskColor(s) {
  return { high: "#F05A5A", mid: "#F5C04A", low: "#52C7D7" }[riskLevel(s)];
}

// 74 minus the applied fixes
function score() {
  return 74 - FIXES.reduce((a, [k, v]) => a + (applied[k] ? v : 0), 0);
}
// estimated premium (simple formula for the demo)
function calcPremium(s, p = 50000) {
  return p * 4 * (0.5 + s * 0.0105);
}

// re-render all texts (used when switching language)
function render() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-t]").forEach((e) => (e.textContent = t(e.dataset.t)));
  document.querySelectorAll("[data-ph]").forEach((e) => (e.placeholder = t(e.dataset.ph)));
  $("langBtn").textContent = lang === "ar" ? "EN" : "عربي";
  $("roleTag").textContent = role === "org" ? t("roleOrg") : t("roleIns");
  renderJourney();
  document.querySelectorAll(".side").forEach((el) => {
    const a = +el.dataset.side;
    el.innerHTML = [
      [8, "nav1"],
      [8, "nav2"],
      [9, "nav3"],
      [10, "nav4"],
    ]
      .map(
        ([s, k], i) =>
          `<button class="${(a === 8 && i === 0) || (a === 10 && i === 3) ? "on" : ""}" onclick="go(${s})">${["▦", "🗓", "📄", "⚡"][i]} &nbsp;${t(k)}</button>`,
      )
      .join("");
  });
  // org events
  $("evCards").innerHTML = EVENTS.map(
    (e, i) =>
      `<div class="card ev" onclick="go(${i === 0 ? 5 : 3})">
        <div class="row between">
          <b>${e.n[lang === "ar" ? 0 : 1]}</b>
          <span class="badge ${riskBadgeClass(e.s)}">${t(riskLevel(e.s))}</span>
        </div>
        <div class="meta"><span class="ltr">${e.d}</span> · <span class="ltr">${formatNumber(e.p)}</span> ${t("att")}</div>
        <div class="row between">
          <span class="small mut">${t("riskScore")}</span>
          <span class="score ltr" style="color:${riskColor(e.s)}">${e.s}</span>
        </div>
      </div>`,
  ).join("");
  // setup
  $("fName").value = t("ev1");
  $("fType").innerHTML = TEXTS.types[lang === "ar" ? 0 : 1].map((x) => `<option>${x}</option>`).join("");
  $("gateRows").innerHTML = GATES.map(
    (g, i) =>
      `<div class="gate-row">
        <span>${t("gate")} <span class="ltr">${i + 1}</span></span>
        <input class="ltr" value="${g.c}" style="padding:6px 10px">
        <button class="tog ${i === 3 ? "on" : ""}" onclick="this.classList.toggle('on')"></button>
      </div>`,
  ).join("");
  // alloc
  const tot = GATES.reduce((a, g) => a + g.c, 0);
  $("allocBody").innerHTML = GATES.map(
    (g, i) =>
      `<tr class="click" onclick="selectGate(${i})">
        <td>${t("gate")} <span class="ltr">${i + 1}</span>${i === 3 ? ` <span class="badge b-te">${t("backup")}</span>` : ""}</td>
        <td><span class="ltr">${g.c}</span></td>
        <td><span class="ltr">${formatNumber((50000 * g.c) / tot)}</span></td>
        <td>
          <div style="background:var(--line);border-radius:6px;height:8px;width:120px">
            <div style="height:8px;border-radius:6px;background:var(--te);width:${(g.c / tot) * 100 * 2.5}%"></div>
          </div>
          <span class="ltr small">${Math.round((g.c / tot) * 100)}%</span>
        </td>
      </tr>`,
  ).join("");
  $("tkEv").textContent = t("ev1");
  renderTicket();
  // results
  renderResults();
  renderLive();
  renderIns();
  renderReport();
  $("clChart").innerHTML = lineChart(
    [2.1, 2.8, 3.6, 4.4, 5.1, 5.6, 5.4, 5.2, 4.6, 3.8, 3.0, 2.4],
    4.5,
    ["21:30", "", "21:40", "", "21:50", "", "22:00", "", "22:10", "", "22:20", ""],
    true,
  );
}

/* ---- journey bar ---- */
// screen number -> journey step
const JOURNEY_MAP = { 3: 1, 11: 1, 4: 2, 6: 4, 8: 5, 9: 6, 7: 7, 10: 8 };
function currentJourneyStep() {
  if (curScreen === 5) return FIXES.some(([k]) => applied[k]) ? 4 : 3;
  return JOURNEY_MAP[curScreen] || 0;
}
function renderJourney() {
  const c = currentJourneyStep(),
    el = $("journey");
  el.classList.toggle("hide", !c);
  if (!c) return;
  const who = (i) => (i <= 4 ? ["o", "whoO"] : i <= 6 ? ["i", "whoI"] : ["x", "whoX"]);
  const sent = reportSent;
  // the organizer never sees the underwriter's decision or the claims
  const steps = role === "org" ? [1, 2, 3, 4, 5, 7] : [1, 2, 3, 4, 5, 6, 7, 8];
  el.innerHTML =
    '<div class="jw">' +
    steps
      .map((i, idx) => {
        const done = i < c || (i === 5 && sent && c !== 5);
        const w = who(i);
        const orgStep5 = role === "org" && i === 5;
        return (
          (idx > 0 ? '<span class="jsep">' + (lang === "ar" ? "‹" : "›") + "</span>" : "") +
          `<div class="js ${i === c ? "on" : done ? "done" : ""} ${i > 6 ? "ext" : ""}">
            <span class="who ${orgStep5 ? "o" : w[0]}">${t(orgStep5 ? "whoO" : w[1])}</span>
            <b>${t(orgStep5 ? "j5o" : "j" + i)}</b>
          </div>`
        );
      })
      .join("") +
    '</div><div class="jcap">' +
    t("jcap") +
    "</div>";
}

function toInsurer() {
  role = "ins";
  render();
  go(8);
}

/* ---- tickets ---- */

function selectGate(i) {
  selGate = i;
  renderTicket();
}
function renderTicket() {
  document
    .querySelectorAll("#allocBody tr")
    .forEach((r, k) => (r.style.background = k === selGate ? "var(--hi)" : ""));
  document
    .querySelectorAll(".screen#s6 .gate")
    .forEach((e) => (e.textContent = t("gate") + " " + (selGate + 1)));
  $("qrCode").textContent = "GATE-0" + (selGate + 1) + " · TKT-5" + (1000 + selGate * 137);
  drawQR(selGate + 3);
}

/* ---- navigation ---- */
function go(n) {
  curScreen = n;
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("on"));
  $("s" + n).classList.add("on");
  window.scrollTo(0, 0);
  const logged = n !== 1;
  $("roleTag").classList.toggle("hide", !logged);
  $("outBtn").classList.toggle("hide", !logged);
  if (n === 4) startSim();
  else stopSim();
  if (n === 3) drawMini();
  renderJourney();
  if (n === 8) $("newRep").classList.toggle("hide", !reportSent);
}
/* ---- sign in ---- */
function showAuth(id) {
  ["authLogin", "authRegister", "authOtp", "authAdmin"].forEach((v) =>
    $(v).classList.toggle("hide", v !== id),
  );
  $("adminBtn").classList.toggle("hide", id === "authAdmin");
  document.querySelectorAll(".robot").forEach((r) => r.classList.remove("ok", "loading", "shake"));
}

// demo "not a robot" check
function checkRobot(el) {
  if (el.classList.contains("ok")) return;
  el.classList.add("loading");
  setTimeout(() => {
    el.classList.remove("loading");
    el.classList.add("ok");
  }, 700);
}

function robotPassed(id) {
  const el = $(id);
  if (el.classList.contains("ok")) return true;
  el.classList.remove("shake");
  void el.offsetWidth;
  el.classList.add("shake");
  toast(t("robotErr"));
  return false;
}

function register() {
  const same = $("regPass").value === $("regPass2").value;
  $("passErr").classList.toggle("hide", same);
  if (same) showAuth("authOtp");
}

function login() {
  if (!$("authLogin").classList.contains("hide") && !robotPassed("robotLogin")) return;
  role = "org";
  render();
  go(2);
}

function adminLogin() {
  if (!robotPassed("robotAdmin")) return;
  role = "ins";
  render();
  go(8);
}

function logout() {
  showAuth("authLogin");
  go(1);
}
function toggleLang() {
  lang = lang === "ar" ? "en" : "ar";
  render();
}

function toast(m) {
  const e = $("toast");
  e.textContent = m;
  e.classList.add("on");
  setTimeout(() => e.classList.remove("on"), 2000);
}

/* ---- venue drawing ---- */
const GATE_POS = [
  [0.12, 0.92],
  [0.38, 0.92],
  [0.64, 0.92],
  [0.9, 0.92],
];
function drawVenue(ctx, W, H, colors) {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = "#0B1422";
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = "#24354F";
  ctx.lineWidth = 2;
  ctx.strokeRect(W * 0.04, H * 0.06, W * 0.92, H * 0.78);
  ctx.fillStyle = "#17253B";
  ctx.fillRect(W * 0.3, H * 0.08, W * 0.4, H * 0.12);
  ctx.fillStyle = "#AEB9C9";
  ctx.font = `${Math.max(11, H * 0.035)}px sans-serif`;
  ctx.textAlign = "center";
  ctx.fillText(lang === "ar" ? "المسرح" : "STAGE", W * 0.5, H * 0.155);
  ctx.fillStyle = "#132036";
  ctx.fillRect(W * 0.55, H * 0.86, W * 0.2, H * 0.13);
  ctx.fillStyle = "#5B6C86";
  ctx.fillText(lang === "ar" ? "المواقف" : "PARKING", W * 0.65, H * 0.955);
  GATE_POS.forEach(([x, y], i) => {
    const c = colors ? colors[i] : i === 3 ? "#52C7D7" : "#FF9248";
    ctx.fillStyle = c;
    ctx.fillRect(W * x - W * 0.035, H * 0.83, W * 0.07, H * 0.025);
    ctx.fillStyle = "#fff";
    ctx.font = `bold ${Math.max(11, H * 0.032)}px sans-serif`;
    ctx.fillText((lang === "ar" ? "بوابة " : "G") + (i + 1), W * x, H * 0.81);
  });
}
function drawMini() {
  const c = $("mini");
  drawVenue(c.getContext("2d"), c.width, c.height);
}

/* ---- simulation ---- */
let agents = [],
  raf = null,
  tick = 0;
function startSim() {
  stopSim();
  tick = 0;
  agents = [];
  const c = $("sim"),
    W = c.width,
    H = c.height;
  for (let i = 0; i < 650; i++) {
    const r = Math.random();
    const g = r < 0.52 ? 2 : r < 0.72 ? 1 : r < 0.9 ? 0 : 3;
    agents.push({
      x: W * (0.12 + Math.random() * 0.76),
      y: H * (0.25 + Math.random() * 0.5),
      g,
      done: false,
      delay: Math.random() * 120,
    });
  }
  loop();
}
function stopSim() {
  if (raf) cancelAnimationFrame(raf);
  raf = null;
}
function loop() {
  const c = $("sim"),
    ctx = c.getContext("2d"),
    W = c.width,
    H = c.height;
  tick++;
  const queue = [0, 0, 0, 0];
  agents.forEach((a) => {
    if (a.done || tick < a.delay) return;
    const tx = W * GATE_POS[a.g][0],
      ty = H * 0.83;
    const dx = tx - a.x,
      dy = ty - a.y,
      d = Math.hypot(dx, dy);
    if (d < H * 0.13) queue[a.g]++;
    const slow = d < H * 0.13 ? 0.25 : 1;
    a.x += (dx / d) * 1.1 * slow + (Math.random() - 0.5) * 0.8;
    a.y += (dy / d) * 1.1 * slow + (Math.random() - 0.5) * 0.6;
  });
  // gate throughput
  const cap = [2, 2, 1, 1];
  [0, 1, 2, 3].forEach((g) => {
    let n = 0;
    agents.forEach((a) => {
      if (
        !a.done &&
        a.g === g &&
        n < cap[g] &&
        Math.hypot(W * GATE_POS[g][0] - a.x, H * 0.83 - a.y) < 12 &&
        tick % 3 === 0
      ) {
        a.done = true;
        n++;
      }
    });
  });
  const col = queue.map((q) => (q > 110 ? "#F05A5A" : q > 55 ? "#F5C04A" : "#3FC98A"));
  drawVenue(ctx, W, H, col);
  agents.forEach((a) => {
    if (a.done) return;
    ctx.fillStyle = col[a.g];
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.arc(a.x, a.y, 2.6, 0, 7);
    ctx.fill();
  });
  ctx.globalAlpha = 1;
  if (queue[2] > 110) {
    ctx.strokeStyle = "rgba(240,90,90," + (0.4 + 0.4 * Math.sin(tick / 6)) + ")";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(W * GATE_POS[2][0], H * 0.8, 60 + 6 * Math.sin(tick / 6), 0, 7);
    ctx.stroke();
  }
  const p = Math.min(1, tick / 420);
  $("mDen").textContent = (4.8 * p).toFixed(1);
  $("mEv").textContent = Math.round(14 * p);
  $("mCh").textContent = p > 0.35 ? t("gate3") : "—";
  $("simClock").textContent = "19:" + String(Math.min(59, Math.floor(tick / 8))).padStart(2, "0");
  if (tick < 900) raf = requestAnimationFrame(loop);
}

/* ---- results ---- */
function renderResults() {
  const s = score();
  const arc = $("gArc");
  arc.style.strokeDashoffset = 528 - (528 * s) / 100;
  arc.style.stroke = riskColor(s);
  $("gVal").textContent = s;
  $("gVal").style.color = riskColor(s);
  $("gBadge").innerHTML = `<span class="badge ${riskBadgeClass(s)}">${t(riskLevel(s))}</span>`;
  $("prem").textContent = formatNumber(calcPremium(s));
  const sv = calcPremium(74) - calcPremium(s);
  $("saveBox").classList.toggle("hide", sv <= 0);
  $("savedV").textContent = formatNumber(sv);
  $("resSub").textContent = `${t("ev1")} · ${formatNumber(50000)} ${t("att")}`;
  $("fixes").innerHTML = FIXES.map(
    ([k, v]) =>
      `<div class="fix ${applied[k] ? "done" : ""}">
        <div>
          <b>${t(k)}</b>
          <div class="small mut">${t(k + "d")}</div>
        </div>
        <div class="row">
          <span class="imp">−${v}</span>
          <button class="${applied[k] ? "btn2" : "btn"} sm" onclick="toggleFix('${k}')">${applied[k] ? t("applied1") : t("apply")}</button>
        </div>
      </div>`,
  ).join("");
}
function toggleFix(k) {
  applied[k] = !applied[k];
  renderResults();
  renderReport();
  renderIns();
}
function sendReport() {
  reportSent = true;
  toast(t("repSent"));
  $("toInsBtn").classList.remove("hide");
  renderIns();
  renderJourney();
}

/* ---- underwriter decision ---- */
function pickDecision(d) {
  decision = d;
  document.querySelectorAll("#uwOpts .opt").forEach((b) => b.classList.toggle("sel", b.dataset.dec === d));
  $("discBox").classList.toggle("hide", d !== "accept");
  $("inspectBox").classList.toggle("hide", d !== "inspect");
  $("rejectBox").classList.toggle("hide", d !== "reject");
  const notes = { accept: "noteAccept", inspect: "noteInspect", reject: "noteReject" };
  $("decNote").textContent = t(notes[d]);
}

function sendDecision() {
  const msg = { accept: "sentAccept", inspect: "sentInspect", reject: "sentReject" };
  toast(t(msg[decision]));
}

/* ---- processing fee (demo payment) ---- */
function pickPay(m) {
  document
    .querySelectorAll("#payMethods .method")
    .forEach((b) => b.classList.toggle("sel", b.dataset.m === m));
  $("payCard").classList.toggle("hide", !["mada", "visa", "master"].includes(m));
  $("payStc").classList.toggle("hide", m !== "stc");
  $("payApple").classList.toggle("hide", m !== "apple");
}

function payFee() {
  toast(t("paid"));
  setTimeout(() => go(4), 900);
}

/* ---- organizer acknowledgement ---- */
function openAck() {
  ["ack1", "ack2", "ack3"].forEach((id) => ($(id).checked = false));
  checkAck();
  $("ackModal").classList.add("on");
}

function checkAck() {
  const all = ["ack1", "ack2", "ack3"].every((id) => $(id).checked);
  $("ackBtn").disabled = !all;
}

function confirmAck() {
  $("ackModal").classList.remove("on");
  go(11);
}

function closeAck() {
  $("ackModal").classList.remove("on");
}

/* ---- report modal ---- */
function openReport() {
  const s = score();
  const improved = s < 74;
  const f = (74 - s) / 27;
  const actions = FIXES.filter(([k]) => applied[k]).map(([k]) => t(k));

  const row = (label, before, after) =>
    `<tr><td>${label}</td><td>${before}</td>` +
    (improved ? `<td class="imp-col">${after}</td>` : "") +
    `</tr>`;
  const num = (v) => `<span class="ltr">${v}</span>`;
  const money = (v) => `${num(formatNumber(v))} ${t("sar")}`;

  $("repDocSub").textContent = `${t("ev1")} · 18/12/2026 · ${formatNumber(50000)} ${t("att")}`;
  $("repTable").innerHTML =
    `<tr><th></th><th>${t("current")}</th>${improved ? `<th>${t("improved")}</th>` : ""}</tr>` +
    row(t("riskScore"), num("74 / 100"), num(`${s} / 100`)) +
    row(t("premium"), money(calcPremium(74)), money(calcPremium(s))) +
    row(t("density") + " (" + t("perM2") + ")", num("4.8"), num((4.8 - 1.9 * f).toFixed(1))) +
    row(t("evac2") + " (" + t("min") + ")", num(14), num(Math.round(14 - 6 * f))) +
    row(t("choke"), t("gate3"), t("gate3")) +
    `<tr><td>${t("rAction")}</td><td colspan="2">${actions.length ? actions.join("، ") : t("rNone")}</td></tr>`;

  $("repModal").classList.add("on");
}

function closeReport() {
  $("repModal").classList.remove("on");
}

/* ---- charts ---- */
function lineChart(vals, limit, labels, red) {
  const W = 640,
    H = 200,
    P = 30,
    mx = 6.5;
  const x = (i) => P + (i * (W - 2 * P)) / (vals.length - 1),
    y = (v) => H - P - (v / mx) * (H - 2 * P);
  const pts = vals.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const area = `${x(0)},${y(0)} ${pts} ${x(vals.length - 1)},${y(0)}`;
  const c = red ? "#F05A5A" : "#FF9248";
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;direction:ltr"><polygon points="${area}" fill="${c}" opacity=".12"/>
  <line x1="${P}" x2="${W - P}" y1="${y(limit)}" y2="${y(limit)}" stroke="#F05A5A" stroke-dasharray="6 5" stroke-width="2"/>
  <text x="${P}" y="${y(limit) - 6}" fill="#F05A5A" font-size="12" text-anchor="start">${t("limit")} ${limit}</text>
  <polyline points="${pts}" fill="none" stroke="${c}" stroke-width="3"/>
  ${vals.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${v > limit ? "#F05A5A" : "#52C7D7"}"/>`).join("")}
  ${labels.map((l, i) => (l ? `<text x="${x(i)}" y="${H - 8}" fill="#AEB9C9" font-size="11" text-anchor="middle">${l}</text>` : "")).join("")}</svg>`;
}

/* ---- event day ---- */
function renderLive() {
  // tickets per gate come from the gate allocation (each gate's share of 50,000 by capacity).
  // a healthy gate is predicted slightly above its tickets (a safety margin);
  // gate 3 has no margin (prediction = tickets) until the fix gives it one
  const tot = GATES.reduce((a, g) => a + g.c, 0);
  const tickets = GATES.map((g) => Math.round((50000 * g.c) / tot));
  const predicted = [13200, 10950, liveFixed ? 16050 : tickets[2], 11050];
  const data = tickets.map((cap, i) => [cap, predicted[i]]);
  $("gCards").innerHTML = data
    .map(([cap, pred], i) => {
      const c = pred <= cap ? "red" : "";
      const color = c === "red" ? "var(--red)" : c === "yel" ? "var(--yel)" : "var(--grn)";
      const over = pred > cap ? ` <span class="small">(+${formatNumber(pred - cap)})</span>` : ` <span class="small">(=)</span>`;
      return `
        <div class="card gcard ${c}" style="padding:14px">
          <b>${t("gate")} <span class="ltr">${i + 1}</span></b>
          <div class="small mut" style="margin-top:8px">${t("exp")}</div>
          <div class="ltr" style="font-weight:700">${formatNumber(cap)}</div>
          <div class="small mut">${t("act")}</div>
          <div class="ltr" style="font-weight:800;font-size:20px;color:${color}">${formatNumber(pred)}${over}</div>
        </div>`;
    })
    .join("");
  const box = $("alertBox");
  box.classList.toggle("okk", liveFixed);
  $("alertT").textContent = liveFixed ? t("okT") : t("alertT");
  $("alertS").textContent = liveFixed ? t("okS") : t("alertS");
  $("alertBtn").classList.toggle("hide", liveFixed);
  const now = ["21:34", "", "21:38", "", "21:42", "", "21:46", "", "21:49"];
  $("chart").innerHTML = lineChart(
    liveFixed ? [3.2, 3.4, 3.5, 3.4, 3.3, 3.1, 3.0, 2.9, 2.8] : [3.2, 3.6, 4.0, 4.4, 4.8, 5.1, 5.3, 5.4, 5.5],
    4.5,
    now,
    !liveFixed,
  );
  $("notifTx").textContent = t("notif");
  $("qrPhone").innerHTML = qrRects(4); // the new ticket QR for gate 1
  $("notif").classList.toggle("hide", !liveFixed);
}
function applyLive() {
  liveFixed = true;
  renderLive();
}

/* ---- insurer ---- */
// "after" column: new score, "pending" or a dash
function afterCell(r) {
  const before = r[3];
  const after = r[4];
  if (after !== null && after !== before) {
    return `<span class="ltr" style="color:${riskColor(after)};font-weight:800">${after}</span>`;
  }
  return `<span class="mut">${after === null ? t("pending") : "—"}</span>`;
}

function statusClass(status) {
  if (status === "done") return "b-te";
  if (status === "newRep") return "b-or";
  return "b-yel";
}

function renderIns() {
  const s = score();
  const rows = [
    [
      ["شركة صدى للترفيه", "Sada Entertainment"],
      ["مهرجان الرياض الموسيقي", "Riyadh Music Festival"],
      50000,
      74,
      reportSent ? s : null,
      reportSent ? "newRep" : "wait",
    ],
    [
      ["نادي الشمال الرياضي", "North Sports Club"],
      ["مباراة نهائي الكأس", "Cup Final Match"],
      35000,
      58,
      null,
      "wait",
    ],
    [["مؤسسة فعاليات الجوف", "Al-Jouf Events"], ["مهرجان الزيتون", "Olive Festival"], 20000, 61, 44, "done"],
    [["دار المعارض", "Expo House"], ["معرض الكتاب", "Book Fair"], 12000, 31, 28, "done"],
  ];
  const i = lang === "ar" ? 0 : 1;
  $("insBody").innerHTML = rows
    .map(
      (r, k) =>
        `<tr class="click" onclick="go(9)">
          <td>${r[0][i]}</td>
          <td>${r[1][i]}</td>
          <td><span class="ltr">${formatNumber(r[2])}</span></td>
          <td><span class="ltr" style="color:${riskColor(r[3])};font-weight:800">${r[3]}</span></td>
          <td>${afterCell(r)}</td>
          <td><span class="badge ${statusClass(r[5])}">${t(r[5])}</span></td>
        </tr>`,
    )
    .join("");
  const opp = [
    [["مهرجان الشتاء – سكاكا", "Winter Festival – Sakaka"], "10/01/2027", 18000],
    [["سباق الهجن الدولي", "International Camel Race"], "25/01/2027", 40000],
    [["حفل اليوم الوطني", "National Day Concert"], "15/02/2027", 30000],
  ];
  $("oppBody").innerHTML = opp
    .map(
      (o) =>
        `<tr>
          <td>${o[0][i]}</td>
          <td><span class="ltr">${o[1]}</span></td>
          <td><span class="ltr">${formatNumber(o[2])}</span></td>
          <td><span class="badge b-or">${t("verify")}</span></td>
          <td><button class="btn2 sm" onclick="toast(t('contacted'))">${t("contact")}</button></td>
        </tr>`,
    )
    .join("");
}

/* ---- underwriter report ---- */
function renderReport() {
  const s = score(),
    any = s < 74;
  $("repTitle").textContent = t("ev1");
  $("repSub").textContent =
    `${lang === "ar" ? "شركة صدى للترفيه" : "Sada Entertainment"} · 18/12/2026 · ${formatNumber(50000)} ${t("att")}`;
  const f = (74 - s) / 27;
  const den = (4.8 - 1.9 * f).toFixed(1),
    ev = Math.round(14 - 6 * f);
  $("cmpBox").innerHTML = [
    [t("riskScore"), 74, s],
    [t("density") + " (" + t("perM2") + ")", "4.8", den],
    [t("evac2") + " (" + t("min") + ")", 14, ev],
  ]
    .map(
      (r) =>
        `<div class="small mut" style="text-align:center">${r[0]}</div>
        <div class="cmp">
          <span class="a ltr">${r[1]}</span>
          <span class="mut">${lang === "ar" ? "←" : "→"}</span>
          <span class="b ltr" style="color:${any ? "var(--te)" : "var(--mut)"}">${r[2]}</span>
        </div>`,
    )
    .join("");
  const list = FIXES.filter(([k]) => applied[k]);
  $("appliedList").innerHTML = list.length
    ? list.map(([k, v]) => `<li>${t(k)} <span class="small mut ltr">(−${v})</span></li>`).join("")
    : `<li style="color:var(--mut)">${lang === "ar" ? "لم يطبّق مدير الفعالية أي تحسين بعد" : "No improvements applied yet"}</li>`;
  $("repPrem").textContent = formatNumber(calcPremium(s));
  pickDecision(decision);
}
/* QR encoded per gate (demo) */
function qrRects(seed0) {
  let s = "";
  const r = (x, y) => (s += `<rect x="${x}" y="${y}" width="1" height="1"/>`);
  const fin = (ox, oy) => {
    for (let i = 0; i < 7; i++)
      for (let j = 0; j < 7; j++)
        if (i === 0 || j === 0 || i === 6 || j === 6 || (i > 1 && i < 5 && j > 1 && j < 5)) r(ox + i, oy + j);
  };
  fin(0, 0);
  fin(14, 0);
  fin(0, 14);
  let seed = seed0 * 977 + 7;
  const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let i = 0; i < 21; i++)
    for (let j = 0; j < 21; j++) {
      if ((i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12)) continue;
      if (rnd() > 0.5) r(i, j);
    }
  return `<g fill="#101B2D">${s}</g>`;
}

function drawQR(seed0) {
  $("qr").innerHTML = qrRects(seed0);
}

// start
render();
