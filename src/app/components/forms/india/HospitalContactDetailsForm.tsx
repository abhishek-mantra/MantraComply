import { useState } from "react";
import { CheckCircle2, ChevronDown, Copy, Landmark, UserCheck } from "lucide-react";
import { IndiaFormButtons } from "./IndiaFormButtons";
import { ContextualHelpLink } from "../../shared/ContextualHelpLink";

interface HospitalContactDetailsFormProps {
  initialData?: any;
  onNext: (data: any) => void;
  onBack?: () => void;
  isFirstStep?: boolean;
}

interface ContactFields {
  name: string;
  email: string;
  number: string;
}

type ContactRoleKey =
  | "ceo"
  | "tpaCoordinator"
  | "signingAuthority"
  | "billingPerson"
  | "medicalSuperintendent"
  | "medicalDirector"
  | "administrator"
  | "marketingHead";

const CONTACT_ROLES: {
  key: ContactRoleKey;
  label: string;
  shortLabel: string;
  namePlaceholder: string;
  emailPlaceholder: string;
}[] = [
  {
    key: "ceo",
    label: "CEO",
    shortLabel: "CEO",
    namePlaceholder: "Enter CEO Name",
    emailPlaceholder: "Enter CEO Email Address",
  },
  {
    key: "tpaCoordinator",
    label: "TPA Co-Ordinator",
    shortLabel: "TPA Co-Ordinator",
    namePlaceholder: "Enter TPA Co-Ordinator Name",
    emailPlaceholder: "Enter TPA Co-Ordinator Email",
  },
  {
    key: "signingAuthority",
    label: "Hospital Signing Authority",
    shortLabel: "Signing Authority",
    namePlaceholder: "Enter Signing Authority Name",
    emailPlaceholder: "Enter Email Address",
  },
  {
    key: "billingPerson",
    label: "Billing Person",
    shortLabel: "Billing Person",
    namePlaceholder: "Enter Billing Person Name",
    emailPlaceholder: "Enter Email Address",
  },
  {
    key: "medicalSuperintendent",
    label: "Medical Superintendent",
    shortLabel: "Medical Superintendent",
    namePlaceholder: "Enter Medical Superintendent Name",
    emailPlaceholder: "Enter Email Address",
  },
  {
    key: "medicalDirector",
    label: "Medical Director",
    shortLabel: "Medical Director",
    namePlaceholder: "Enter Medical Director Name",
    emailPlaceholder: "Enter Email Address",
  },
  {
    key: "administrator",
    label: "Administrator",
    shortLabel: "Administrator",
    namePlaceholder: "Enter Administrator Name",
    emailPlaceholder: "Enter Email Address",
  },
  {
    key: "marketingHead",
    label: "Marketing Head",
    shortLabel: "Marketing Head",
    namePlaceholder: "Enter Marketing Head Name",
    emailPlaceholder: "Enter Email Address",
  },
];

export function HospitalContactDetailsForm({
  initialData,
  onNext,
  onBack,
  isFirstStep = false,
}: HospitalContactDetailsFormProps) {
  const [contacts, setContacts] = useState<Record<ContactRoleKey, ContactFields>>({
    ceo: {
      name: initialData?.ceoName || "",
      email: initialData?.ceoEmail || "",
      number: initialData?.ceoNumber || "",
    },
    tpaCoordinator: {
      name: initialData?.tpaCoordinatorName || "",
      email: initialData?.tpaCoordinatorEmail || "",
      number: initialData?.tpaCoordinatorNumber || "",
    },
    signingAuthority: {
      name: initialData?.signingAuthorityName || "",
      email: initialData?.signingAuthorityEmail || "",
      number: initialData?.signingAuthorityNumber || "",
    },
    billingPerson: {
      name: initialData?.billingPersonName || "",
      email: initialData?.billingPersonEmail || "",
      number: initialData?.billingPersonNumber || "",
    },
    medicalSuperintendent: {
      name: initialData?.medicalSuperintendentName || "",
      email: initialData?.medicalSuperintendentEmail || "",
      number: initialData?.medicalSuperintendentNumber || "",
    },
    medicalDirector: {
      name: initialData?.medicalDirectorName || "",
      email: initialData?.medicalDirectorEmail || "",
      number: initialData?.medicalDirectorNumber || "",
    },
    administrator: {
      name: initialData?.administratorName || "",
      email: initialData?.administratorEmail || "",
      number: initialData?.administratorNumber || "",
    },
    marketingHead: {
      name: initialData?.marketingHeadName || "",
      email: initialData?.marketingHeadEmail || "",
      number: initialData?.marketingHeadNumber || "",
    },
  });

  // Account Details (Mandatory)
  const [accountNo, setAccountNo] = useState(initialData?.accountNo || "");
  const [ifscCode, setIfscCode] = useState(initialData?.ifscCode || "");
  const [accountType, setAccountType] = useState(initialData?.accountType || "");
  const [bankName, setBankName] = useState(initialData?.bankName || "");

  // Track which contact cards are expanded (default first two open)
  const [openCards, setOpenCards] = useState<Record<ContactRoleKey, boolean>>({
    ceo: true,
    tpaCoordinator: true,
    signingAuthority: false,
    billingPerson: false,
    medicalSuperintendent: false,
    medicalDirector: false,
    administrator: false,
    marketingHead: false,
  });

  const isRoleComplete = (key: ContactRoleKey) => {
    const c = contacts[key];
    return Boolean(c.name.trim() && c.email.trim() && c.number.trim());
  };

  const completedCount = CONTACT_ROLES.filter((r) => isRoleComplete(r.key)).length;
  const allExpanded = CONTACT_ROLES.every((r) => openCards[r.key]);

  const toggleCard = (key: ContactRoleKey) => {
    setOpenCards((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleAllCards = () => {
    const next = !allExpanded;
    const updated = {} as Record<ContactRoleKey, boolean>;
    CONTACT_ROLES.forEach((r) => {
      updated[r.key] = next;
    });
    setOpenCards(updated);
  };

  const updateContactField = (
    roleKey: ContactRoleKey,
    field: keyof ContactFields,
    value: string
  ) => {
    setContacts((prev) => ({
      ...prev,
      [roleKey]: { ...prev[roleKey], [field]: value },
    }));
  };

  const copyFromRole = (targetKey: ContactRoleKey, sourceKey: ContactRoleKey) => {
    const source = contacts[sourceKey];
    setContacts((prev) => ({
      ...prev,
      [targetKey]: { ...source },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const firstIncomplete = CONTACT_ROLES.find((r) => !isRoleComplete(r.key));
    if (firstIncomplete) {
      setOpenCards((prev) => ({ ...prev, [firstIncomplete.key]: true }));
      alert(`Please complete Name, Email, and Contact Number for ${firstIncomplete.label}.`);
      return;
    }

    if (!accountNo.trim() || !ifscCode.trim() || !accountType || !bankName.trim()) {
      alert("Please complete all required Account Details.");
      return;
    }

    onNext({
      ceoName: contacts.ceo.name,
      ceoEmail: contacts.ceo.email,
      ceoNumber: contacts.ceo.number,
      tpaCoordinatorName: contacts.tpaCoordinator.name,
      tpaCoordinatorEmail: contacts.tpaCoordinator.email,
      tpaCoordinatorNumber: contacts.tpaCoordinator.number,
      signingAuthorityName: contacts.signingAuthority.name,
      signingAuthorityEmail: contacts.signingAuthority.email,
      signingAuthorityNumber: contacts.signingAuthority.number,
      billingPersonName: contacts.billingPerson.name,
      billingPersonEmail: contacts.billingPerson.email,
      billingPersonNumber: contacts.billingPerson.number,
      medicalSuperintendentName: contacts.medicalSuperintendent.name,
      medicalSuperintendentEmail: contacts.medicalSuperintendent.email,
      medicalSuperintendentNumber: contacts.medicalSuperintendent.number,
      medicalDirectorName: contacts.medicalDirector.name,
      medicalDirectorEmail: contacts.medicalDirector.email,
      medicalDirectorNumber: contacts.medicalDirector.number,
      administratorName: contacts.administrator.name,
      administratorEmail: contacts.administrator.email,
      administratorNumber: contacts.administrator.number,
      marketingHeadName: contacts.marketingHead.name,
      marketingHeadEmail: contacts.marketingHead.email,
      marketingHeadNumber: contacts.marketingHead.number,
      accountNo,
      ifscCode,
      accountType,
      bankName,
    });
  };

  const inputClass =
    "w-full px-3.5 py-2.5 border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#2196F3] focus:border-[#2196F3] outline-none text-sm transition-all bg-white placeholder:text-gray-400";
  const labelClass = "block text-xs font-medium text-gray-700 mb-1.5";

  const filledRoles = CONTACT_ROLES.filter((r) => isRoleComplete(r.key));

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Header & Progress Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-[#F8FAFC] border border-gray-200 rounded-2xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1976D2] border border-blue-100 flex items-center justify-center shrink-0">
            <UserCheck className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-900">Key Hospital Contacts</h3>
            <p className="text-xs text-gray-500">
              {completedCount} of {CONTACT_ROLES.length} roles completed
            </p>
            <ContextualHelpLink
              slug="india-staff-quality-and-contacts-guide"
              label="Contact roles & bank account guide"
            />
          </div>
        </div>
        <div className="flex items-center gap-2.5">
          <span
            className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${
              completedCount === CONTACT_ROLES.length
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-blue-50 text-[#1976D2] border-blue-200"
            }`}
          >
            {completedCount}/{CONTACT_ROLES.length} Done
          </span>
          <button
            type="button"
            onClick={toggleAllCards}
            className="text-xs font-semibold text-[#1976D2] hover:text-[#1565C0] px-3 py-1.5 rounded-lg bg-white hover:bg-blue-50 border border-gray-200 transition-colors"
          >
            {allExpanded ? "Collapse All" : "Expand All"}
          </button>
        </div>
      </div>

      {/* Collapsible Contact Role Cards */}
      <div className="space-y-3">
        {CONTACT_ROLES.map((role) => {
          const isOpen = openCards[role.key];
          const complete = isRoleComplete(role.key);
          const data = contacts[role.key];
          const copyableSources = filledRoles.filter((r) => r.key !== role.key);

          return (
            <div
              key={role.key}
              className={`border rounded-2xl bg-white overflow-hidden transition-colors shadow-2xs ${
                complete ? "border-emerald-200/80" : "border-gray-200"
              }`}
            >
              <div
                role="button"
                tabIndex={0}
                onClick={() => toggleCard(role.key)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCard(role.key);
                  }
                }}
                className="flex items-center justify-between gap-3 px-4 py-3 bg-gray-50/70 hover:bg-gray-100/70 transition-colors cursor-pointer select-none"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  {complete ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  ) : (
                    <div className="w-4 h-4 rounded-full border-2 border-gray-300 shrink-0" />
                  )}
                  <span className="text-sm font-semibold text-gray-900 truncate">
                    {role.label} <span className="text-red-500">*</span>
                  </span>
                  {!isOpen && data.name && (
                    <span className="text-xs text-gray-500 truncate hidden sm:inline">
                      — {data.name}
                      {data.number ? ` (${data.number})` : ""}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span
                    className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                      complete
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {complete ? "Complete" : "Pending"}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </div>
              </div>

              {isOpen && (
                <div className="p-4 border-t border-gray-100 space-y-3">
                  {copyableSources.length > 0 && (
                    <div className="flex items-center justify-end gap-2">
                      <Copy className="w-3.5 h-3.5 text-gray-400" />
                      <select
                        value=""
                        onChange={(e) => {
                          if (e.target.value) {
                            copyFromRole(role.key, e.target.value as ContactRoleKey);
                          }
                        }}
                        className="text-xs px-2.5 py-1 border border-gray-200 rounded-lg bg-gray-50 text-gray-700 hover:border-gray-300 focus:outline-none focus:ring-1 focus:ring-[#2196F3]"
                      >
                        <option value="">Same as another contact...</option>
                        {copyableSources.map((src) => (
                          <option key={src.key} value={src.key}>
                            Copy from {src.shortLabel} ({contacts[src.key].name})
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className={labelClass}>
                        {role.shortLabel} Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={role.namePlaceholder}
                        value={data.name}
                        onChange={(e) => updateContactField(role.key, "name", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>
                        {role.shortLabel} Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        placeholder={role.emailPlaceholder}
                        value={data.email}
                        onChange={(e) => updateContactField(role.key, "email", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label className={labelClass}>
                        {role.shortLabel} Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Enter Contact Number"
                        value={data.number}
                        onChange={(e) => updateContactField(role.key, "number", e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Account Details (Mandatory) */}
      <div className="border border-emerald-200/80 rounded-2xl bg-white overflow-hidden shadow-2xs">
        <div className="px-4 py-3 bg-emerald-50/80 border-b border-emerald-200/70 font-semibold text-sm text-emerald-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Landmark className="w-4 h-4 text-emerald-700" />
            <span>Account Details</span>
          </div>
          <span className="text-xs font-normal text-emerald-700">All fields required</span>
        </div>
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className={labelClass}>
              Account No. <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Enter Account Number"
              value={accountNo}
              onChange={(e) => setAccountNo(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              IFSC Code <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={11}
              placeholder="e.g. HDFC0001234"
              value={ifscCode}
              onChange={(e) => setIfscCode(e.target.value.toUpperCase())}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              Account Type <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={accountType}
              onChange={(e) => setAccountType(e.target.value)}
              className={inputClass}
            >
              <option value="">Select Account Type</option>
              <option value="Savings">Savings</option>
              <option value="Current">Current</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>
              Bank Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. HDFC Bank"
              value={bankName}
              onChange={(e) => setBankName(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>
      </div>

      <IndiaFormButtons onBack={onBack} isFirstStep={isFirstStep} submitText="Save and Continue" />
    </form>
  );
}
