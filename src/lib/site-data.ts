export type TableColumn = "name" | "property" | "room" | "status" | "amount" | "date" | "category" | "method";

export type PortalScreen = {
  eyebrow: string;
  title: string;
  description: string;
  cta: string;
  stats: { label: string; value: string; note: string }[];
  primary: { title: string; detail: string; meta: string }[];
  rows: Record<TableColumn, string>[];
  side: { label: string; value: string }[];
};

export const publicNav = [
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Owner portal", href: "/owner" },
  { label: "Tenant portal", href: "/tenant" },
];

export const ownerNav = [
  { label: "Dashboard", href: "/owner" },
  { label: "Properties", href: "/owner/properties" },
  { label: "Rooms", href: "/owner/rooms" },
  { label: "Tenants", href: "/owner/tenants" },
  { label: "Billing", href: "/owner/billing" },
  { label: "Payments", href: "/owner/payments" },
  { label: "Expenses", href: "/owner/expenses" },
  { label: "Complaints", href: "/owner/complaints" },
  { label: "Reports", href: "/owner/reports" },
  { label: "Automations", href: "/owner/automations" },
];

export const tenantNav = [
  { label: "Dashboard", href: "/tenant" },
  { label: "Profile", href: "/tenant/profile" },
  { label: "Room", href: "/tenant/room" },
  { label: "Rent", href: "/tenant/rent" },
  { label: "Pay", href: "/tenant/pay" },
  { label: "Complaints", href: "/tenant/complaints" },
  { label: "Notifications", href: "/tenant/notifications" },
  { label: "History", href: "/tenant/history" },
];

const baseRows: PortalScreen["rows"] = [
  { name: "Aarav Mehta", property: "Green Leaf PG", room: "A-101", status: "Paid", amount: "INR 13,800", date: "08 Apr", category: "Rent", method: "UPI" },
  { name: "Kiran Rao", property: "Metro Stay", room: "B-204", status: "Overdue", amount: "INR 14,200", date: "10 Apr", category: "Rent", method: "Payment link" },
  { name: "Neha Singh", property: "North Block", room: "Pending", status: "Verification", amount: "INR 7,100", date: "Prorated", category: "Onboarding", method: "Invite" },
];

export const ownerScreens: Record<string, PortalScreen> = {
  dashboard: {
    eyebrow: "Owner workspace",
    title: "Run every PG property from one operating dashboard",
    description: "Track occupancy, dues, complaints, income, expenses, and urgent actions across your hostel portfolio.",
    cta: "Generate monthly bills",
    stats: [
      { label: "Properties", value: "06", note: "4 active, 2 onboarding" },
      { label: "Rooms", value: "128", note: "91% occupied" },
      { label: "Monthly income", value: "INR 8.6L", note: "INR 1.2L pending" },
      { label: "Open tickets", value: "18", note: "5 high priority" },
    ],
    primary: [
      { title: "April billing run", detail: "284 draft invoices generated from room assignments and rent rules.", meta: "Ready for review" },
      { title: "Pending rent queue", detail: "14 tenants need payment reminders before late penalty starts.", meta: "WhatsApp ready" },
      { title: "Move-in approvals", detail: "3 verified tenants are waiting for room assignment.", meta: "Action required" },
    ],
    rows: baseRows,
    side: [
      { label: "Occupancy", value: "91%" },
      { label: "Collected", value: "INR 7.4L" },
      { label: "Expenses", value: "INR 4.8L" },
      { label: "Net profit", value: "INR 2.6L" },
    ],
  },
  properties: {
    eyebrow: "Property management",
    title: "List, filter, add, and maintain all hostel properties",
    description: "Manage address, ownership type, facilities, room counts, occupancy, and setup status per property.",
    cta: "Add property",
    stats: [
      { label: "Active properties", value: "04", note: "Across Bengaluru" },
      { label: "Average occupancy", value: "91%", note: "Up 6% this month" },
      { label: "Facilities tracked", value: "14", note: "Wi-Fi, meals, laundry" },
      { label: "Setup tasks", value: "07", note: "Before launch" },
    ],
    primary: [
      { title: "Green Leaf PG", detail: "42 rooms, meals, laundry, Wi-Fi, biometric gate entry.", meta: "95% occupied" },
      { title: "Metro Stay Hostel", detail: "31 rooms, rented property, electricity split by meter.", meta: "86% occupied" },
      { title: "North Block PG", detail: "55 rooms, onboarding facilities and first tenant batch.", meta: "Setup" },
    ],
    rows: baseRows,
    side: [
      { label: "Owned", value: "03" },
      { label: "Rented", value: "03" },
      { label: "Vacant beds", value: "28" },
      { label: "Maintenance due", value: "09" },
    ],
  },
  rooms: {
    eyebrow: "Rooms and occupancy",
    title: "Visual room allocation with bed-level occupancy controls",
    description: "Create rooms, set capacity, assign verified tenants, prevent overbooking, and track vacant, partial, and full states.",
    cta: "Assign tenant",
    stats: [
      { label: "Vacant", value: "12", note: "Rooms with zero occupants" },
      { label: "Partial", value: "36", note: "Rooms with open beds" },
      { label: "Full", value: "80", note: "At capacity" },
      { label: "Move-outs", value: "06", note: "This week" },
    ],
    primary: [
      { title: "A-101", detail: "3 of 3 beds occupied. Rent rule: triple sharing.", meta: "Full" },
      { title: "A-102", detail: "2 of 3 beds occupied. One verified tenant can be assigned.", meta: "Partial" },
      { title: "B-203", detail: "0 of 2 beds occupied. Deep cleaning completed.", meta: "Vacant" },
    ],
    rows: baseRows,
    side: [
      { label: "Capacity", value: "356 beds" },
      { label: "Occupied", value: "324 beds" },
      { label: "Reassignments", value: "04" },
      { label: "Conflicts blocked", value: "02" },
    ],
  },
  tenants: {
    eyebrow: "Tenant lifecycle",
    title: "Invite, verify, assign, move in, and move out tenants",
    description: "Handle OTP invites, Aadhaar approval status, active room assignment, move-in dates, and move-out records.",
    cta: "Invite tenant",
    stats: [
      { label: "Active tenants", value: "284", note: "Across properties" },
      { label: "Verification queue", value: "11", note: "Needs owner review" },
      { label: "Unassigned", value: "03", note: "Verified but no room" },
      { label: "Move-outs", value: "08", note: "This month" },
    ],
    primary: [
      { title: "Verification approvals", detail: "Review submitted identity status before tenant can be assigned.", meta: "11 pending" },
      { title: "Room assignment", detail: "Verified tenants can have only one active bed assignment.", meta: "Rule enforced" },
      { title: "Move-out workflow", detail: "End active assignment, release bed, and stop next invoice.", meta: "Audited" },
    ],
    rows: baseRows,
    side: [
      { label: "Approved", value: "259" },
      { label: "Pending", value: "11" },
      { label: "Rejected", value: "02" },
      { label: "Invite expired", value: "05" },
    ],
  },
  billing: {
    eyebrow: "Billing engine",
    title: "Configure rent rules and preview invoices before finalizing",
    description: "Set base rent, food charges, electricity mode, penalties, due day, overrides, and monthly invoice batches.",
    cta: "Run billing",
    stats: [
      { label: "Draft invoices", value: "284", note: "April cycle" },
      { label: "Overrides", value: "09", note: "Before finalization" },
      { label: "Due day", value: "10", note: "Monthly default" },
      { label: "Prorated bills", value: "07", note: "Move-in/out" },
    ],
    primary: [
      { title: "Base rent", detail: "Configured by property, room type, and sharing plan.", meta: "Editable" },
      { title: "Electricity", detail: "Split equally, fixed amount, or meter-based calculation.", meta: "3 modes" },
      { title: "Food charges", detail: "Included or separate with tenant-wise preview.", meta: "Monthly" },
    ],
    rows: baseRows,
    side: [
      { label: "Subtotal", value: "INR 8.9L" },
      { label: "Discount", value: "INR 32K" },
      { label: "Penalty", value: "INR 18K" },
      { label: "Final", value: "INR 8.6L" },
    ],
  },
  payments: {
    eyebrow: "Payment tracking",
    title: "Collect rent through QR, links, manual entries, and receipt logs",
    description: "View paid, pending, overdue, partial, and failed payments with reconciliation status and receipts.",
    cta: "Send reminders",
    stats: [
      { label: "Paid", value: "238", note: "Invoices cleared" },
      { label: "Pending", value: "32", note: "Before due date" },
      { label: "Overdue", value: "14", note: "Needs reminder" },
      { label: "Manual", value: "09", note: "Cash/transfer" },
    ],
    primary: [
      { title: "UPI QR", detail: "Tenant can scan and complete payment from the rent page.", meta: "Enabled" },
      { title: "Payment link", detail: "Share gateway link over WhatsApp or SMS.", meta: "Ready" },
      { title: "Receipt center", detail: "Download receipts and confirm gateway references.", meta: "Auditable" },
    ],
    rows: baseRows,
    side: [
      { label: "UPI", value: "61%" },
      { label: "Razorpay", value: "24%" },
      { label: "Cash", value: "9%" },
      { label: "Bank", value: "6%" },
    ],
  },
  expenses: {
    eyebrow: "Expense management",
    title: "Record food, electricity, maintenance, rent, and misc expenses",
    description: "Capture amount, date, category, label, receipt upload state, property filter, and monthly summary.",
    cta: "Add expense",
    stats: [
      { label: "Food", value: "INR 2.1L", note: "42% of expenses" },
      { label: "Electricity", value: "INR 68K", note: "Meter-based" },
      { label: "Maintenance", value: "INR 44K", note: "9 open jobs" },
      { label: "Rent paid", value: "INR 1.4L", note: "Rented properties" },
    ],
    primary: [
      { title: "Receipt capture", detail: "Attach bills and mark upload status for audit-ready finance.", meta: "Optional" },
      { title: "Category filters", detail: "Food, electricity, maintenance, rent, and miscellaneous.", meta: "Configured" },
      { title: "Duplicate check", detail: "Similar bill entries are flagged before reporting.", meta: "Warning" },
    ],
    rows: baseRows,
    side: [
      { label: "This month", value: "INR 4.8L" },
      { label: "Last month", value: "INR 4.4L" },
      { label: "Receipts", value: "86%" },
      { label: "Flagged", value: "03" },
    ],
  },
  complaints: {
    eyebrow: "Complaint desk",
    title: "Resolve food, maintenance, electricity, and general complaints",
    description: "Track ticket category, priority, status workflow, owner comments, attachments, and tenant updates.",
    cta: "Assign staff",
    stats: [
      { label: "Open", value: "08", note: "New tickets" },
      { label: "In progress", value: "10", note: "Assigned" },
      { label: "Resolved", value: "64", note: "This month" },
      { label: "High priority", value: "05", note: "Needs owner view" },
    ],
    primary: [
      { title: "CMP-1024", detail: "Water issue in Block B, plumber assigned, tenant notified.", meta: "In progress" },
      { title: "CMP-1025", detail: "Dinner quality feedback with photo attachment.", meta: "Open" },
      { title: "CMP-1026", detail: "Meter reading mismatch resolved after staff comment.", meta: "Resolved" },
    ],
    rows: baseRows,
    side: [
      { label: "Food", value: "11" },
      { label: "Maintenance", value: "18" },
      { label: "Electricity", value: "06" },
      { label: "General", value: "09" },
    ],
  },
  reports: {
    eyebrow: "Reports and P&L",
    title: "See occupancy, income, expenses, defaulters, and profit trends",
    description: "Monthly analytics for realized income, category-wise expenses, property-wise P&L, and defaulter lists.",
    cta: "Export report",
    stats: [
      { label: "Income", value: "INR 8.6L", note: "Collected + pending view" },
      { label: "Realized", value: "INR 7.4L", note: "Collected revenue" },
      { label: "Expenses", value: "INR 4.8L", note: "Categorized" },
      { label: "Net profit", value: "INR 2.6L", note: "April" },
    ],
    primary: [
      { title: "Property comparison", detail: "Compare revenue, costs, occupancy, and profit by PG.", meta: "3 top movers" },
      { title: "Defaulters", detail: "Overdue tenant list with reminders and penalty status.", meta: "14 records" },
      { title: "Month close", detail: "Snapshot generated after invoices and expenses settle.", meta: "Scheduled" },
    ],
    rows: baseRows,
    side: [
      { label: "Green Leaf", value: "INR 1.3L" },
      { label: "Metro Stay", value: "INR 82K" },
      { label: "North Block", value: "INR 48K" },
      { label: "Trend", value: "+12%" },
    ],
  },
  automations: {
    eyebrow: "Notifications and automation",
    title: "Control OTP, reminders, receipts, complaint updates, and billing jobs",
    description: "Configure WhatsApp/SMS templates, delivery logs, billing cycle automation, retry queues, and notification preferences.",
    cta: "Test notification",
    stats: [
      { label: "WhatsApp", value: "Primary", note: "Approved templates" },
      { label: "SMS", value: "Fallback", note: "OTP and failures" },
      { label: "Billing cycle", value: "1st", note: "Monthly job" },
      { label: "Delivery rate", value: "97%", note: "Last 7 days" },
    ],
    primary: [
      { title: "Rent reminders", detail: "Before due date, on due date, and after overdue.", meta: "On" },
      { title: "Receipt messages", detail: "Immediate confirmation after payment status is successful.", meta: "On" },
      { title: "Complaint updates", detail: "Notify tenant when ticket status or owner comment changes.", meta: "On" },
    ],
    rows: baseRows,
    side: [
      { label: "Sent today", value: "412" },
      { label: "Queued", value: "18" },
      { label: "Failed", value: "07" },
      { label: "Retries", value: "05" },
    ],
  },
};

export const tenantScreens: Record<string, PortalScreen> = {
  dashboard: {
    eyebrow: "Tenant portal",
    title: "Everything a resident needs after moving in",
    description: "View room details, rent due, payment status, complaint progress, reminders, and profile verification.",
    cta: "Pay rent",
    stats: [
      { label: "Current room", value: "A-102", note: "Bed 2, triple sharing" },
      { label: "Rent due", value: "INR 14,200", note: "Due 10 Apr" },
      { label: "Complaints", value: "01", note: "In progress" },
      { label: "Verification", value: "Approved", note: "Aadhaar status" },
    ],
    primary: [
      { title: "April rent", detail: "Base rent, food, electricity, and extra charges are ready for payment.", meta: "Overdue" },
      { title: "Room A-102", detail: "Wi-Fi, laundry, attached washroom, meals included.", meta: "Move-in 12 Mar" },
      { title: "Water issue", detail: "Your complaint is assigned to maintenance staff.", meta: "In progress" },
    ],
    rows: baseRows,
    side: [
      { label: "Base rent", value: "INR 10,000" },
      { label: "Food", value: "INR 2,500" },
      { label: "Electricity", value: "INR 1,200" },
      { label: "Extras", value: "INR 500" },
    ],
  },
  profile: {
    eyebrow: "Profile and verification",
    title: "Manage personal details and verification status",
    description: "Update profile, mobile number, emergency contact, document upload state, and verification progress.",
    cta: "Update profile",
    stats: [
      { label: "Profile", value: "92%", note: "Complete" },
      { label: "Mobile OTP", value: "Verified", note: "Primary login" },
      { label: "Aadhaar", value: "Approved", note: "Owner reviewed" },
      { label: "Invite", value: "Used", note: "Tenant onboarded" },
    ],
    primary: [
      { title: "Personal details", detail: "Name, mobile, email, guardian contact, and address.", meta: "Editable" },
      { title: "Identity workflow", detail: "Only verification status is shown in the portal.", meta: "Approved" },
      { title: "Access scope", detail: "Tenant can view only personal room, invoice, and complaint data.", meta: "Restricted" },
    ],
    rows: baseRows,
    side: [
      { label: "Name", value: "Kiran Rao" },
      { label: "Mobile", value: "+91 98765 43210" },
      { label: "Email", value: "kiran@example.com" },
      { label: "Status", value: "Active" },
    ],
  },
  room: {
    eyebrow: "Room details",
    title: "See assigned room, roommates, facilities, and move-in details",
    description: "Tenant-facing room information with property, bed, sharing type, facilities, and roommate list.",
    cta: "Contact owner",
    stats: [
      { label: "Room", value: "A-102", note: "Triple sharing" },
      { label: "Bed", value: "02", note: "Assigned" },
      { label: "Roommates", value: "02", note: "Aarav, Sohan" },
      { label: "Move-in", value: "12 Mar", note: "Active stay" },
    ],
    primary: [
      { title: "Facilities included", detail: "Wi-Fi, meals, laundry, attached washroom, housekeeping.", meta: "Included" },
      { title: "Property", detail: "Metro Stay Hostel, Indiranagar, Bengaluru.", meta: "Active" },
      { title: "House rules", detail: "Visitor hours, quiet time, gate access, and meal timing.", meta: "Visible" },
    ],
    rows: baseRows,
    side: [
      { label: "Type", value: "Triple" },
      { label: "Floor", value: "1st" },
      { label: "Washroom", value: "Attached" },
      { label: "Meals", value: "Included" },
    ],
  },
  rent: {
    eyebrow: "Rent and billing",
    title: "Understand the full monthly rent breakdown",
    description: "View invoice status, charges, due date, payment eligibility, and downloadable invoice details.",
    cta: "Open payment",
    stats: [
      { label: "Total", value: "INR 14,200", note: "April invoice" },
      { label: "Due date", value: "10 Apr", note: "Penalty after due" },
      { label: "Status", value: "Overdue", note: "Payment pending" },
      { label: "Invoice", value: "INV-2042", note: "Finalized" },
    ],
    primary: [
      { title: "Base rent", detail: "Monthly room charge for triple sharing room.", meta: "INR 10,000" },
      { title: "Electricity", detail: "Meter-based split for the room.", meta: "INR 1,200" },
      { title: "Food and extras", detail: "Meal plan plus additional service charges.", meta: "INR 3,000" },
    ],
    rows: baseRows,
    side: [
      { label: "Base", value: "INR 10,000" },
      { label: "Food", value: "INR 2,500" },
      { label: "Electricity", value: "INR 1,200" },
      { label: "Extras", value: "INR 500" },
    ],
  },
  pay: {
    eyebrow: "Payment screen",
    title: "Pay rent using UPI QR or secure payment link",
    description: "Tenant payment flow with QR, payment link, confirmation state, receipt button, and recent attempts.",
    cta: "Pay now",
    stats: [
      { label: "Payable", value: "INR 14,200", note: "Open invoice" },
      { label: "Methods", value: "UPI/Link", note: "Gateway ready" },
      { label: "Attempts", value: "02", note: "One failed, one open" },
      { label: "Receipt", value: "Pending", note: "After confirmation" },
    ],
    primary: [
      { title: "UPI QR", detail: "Scan the QR to complete payment from any UPI app.", meta: "Recommended" },
      { title: "Payment link", detail: "Open secure payment page and complete gateway flow.", meta: "Available" },
      { title: "Confirmation", detail: "Status updates once gateway/webhook confirmation succeeds.", meta: "Waiting" },
    ],
    rows: baseRows,
    side: [
      { label: "Gateway", value: "Razorpay" },
      { label: "Reference", value: "Pending" },
      { label: "Status", value: "Open" },
      { label: "Retry", value: "Allowed" },
    ],
  },
  complaints: {
    eyebrow: "Complaint system",
    title: "Raise issues and track complaint status",
    description: "Submit category, description, optional image, and follow ticket updates from open to resolved.",
    cta: "Submit complaint",
    stats: [
      { label: "Open", value: "01", note: "Water issue" },
      { label: "Resolved", value: "04", note: "Past tickets" },
      { label: "Categories", value: "04", note: "Food, power, maintenance, general" },
      { label: "Last update", value: "Today", note: "Owner comment" },
    ],
    primary: [
      { title: "New complaint", detail: "Choose category, describe issue, and optionally attach image.", meta: "Form" },
      { title: "CMP-1024", detail: "Water issue in Block B. Staff assigned and update sent.", meta: "In progress" },
      { title: "Resolved tickets", detail: "Past issues remain visible with owner comments.", meta: "History" },
    ],
    rows: baseRows,
    side: [
      { label: "Food", value: "01" },
      { label: "Maintenance", value: "03" },
      { label: "Electricity", value: "01" },
      { label: "General", value: "00" },
    ],
  },
  notifications: {
    eyebrow: "Notifications",
    title: "Receive rent reminders, receipts, complaint updates, and system alerts",
    description: "Tenant notification inbox for WhatsApp/SMS reminders, payment confirmations, ticket updates, and alerts.",
    cta: "Manage contact",
    stats: [
      { label: "Unread", value: "03", note: "Needs review" },
      { label: "Rent reminders", value: "02", note: "April" },
      { label: "Receipts", value: "04", note: "Downloaded" },
      { label: "Complaint updates", value: "05", note: "All tickets" },
    ],
    primary: [
      { title: "Rent reminder", detail: "April rent is overdue. Pay now to avoid late penalty.", meta: "Today" },
      { title: "Complaint update", detail: "Water issue moved to In Progress.", meta: "Today" },
      { title: "Payment confirmation", detail: "March rent receipt is available.", meta: "31 Mar" },
    ],
    rows: baseRows,
    side: [
      { label: "WhatsApp", value: "Enabled" },
      { label: "SMS", value: "Fallback" },
      { label: "Email", value: "Enabled" },
      { label: "Opt-in", value: "Active" },
    ],
  },
  history: {
    eyebrow: "Payment history",
    title: "Review past payments and download receipts",
    description: "Month-wise payment history with date, amount, status, method, reference, and receipt actions.",
    cta: "Download receipts",
    stats: [
      { label: "Paid months", value: "08", note: "Current stay" },
      { label: "Receipts", value: "08", note: "Available" },
      { label: "Failed attempts", value: "01", note: "April" },
      { label: "Total paid", value: "INR 1.08L", note: "Since move-in" },
    ],
    primary: [
      { title: "March rent", detail: "Paid through UPI and receipt generated.", meta: "INR 13,800" },
      { title: "February rent", detail: "Paid through payment link.", meta: "INR 13,800" },
      { title: "January rent", detail: "Manual bank transfer reconciled by owner.", meta: "INR 13,500" },
    ],
    rows: baseRows,
    side: [
      { label: "UPI", value: "06" },
      { label: "Link", value: "01" },
      { label: "Bank", value: "01" },
      { label: "Pending", value: "01" },
    ],
  },
};
