import { useState, useRef, useEffect } from "react";
import {
  Building2,
  MapPin,
  FileText,
  ShieldCheck,
  Award,
  Phone,
  ChevronDown,
  Search,
  CheckCircle2,
  ExternalLink,
  Upload,
  X,
} from "lucide-react";
import { IndiaFormButtons } from "./IndiaFormButtons";
import { ContextualHelpLink } from "../../shared/ContextualHelpLink";
import {
  INDIA_STATES,
  LICENSING_LAWS,
  OWNERSHIP_TYPES,
  NABH_ACCREDITATION_TYPES,
  ASPIRATIONAL_DISTRICTS,
  INITIAL_MANDATORY_DOCUMENTS,
  type AspirationalDistrict,
} from "../../../config/indiaGicConfig";

interface GeneralInformationFormProps {
  initialData?: any;
  onNext: (data: any) => void;
  onBack?: () => void;
  isFirstStep?: boolean;
}

export function GeneralInformationForm({
  initialData,
  onNext,
  onBack,
  isFirstStep = false,
}: GeneralInformationFormProps) {
  // ROHINI Registry & GIC Account
  const [rohiniId, setRohiniId] = useState(initialData?.rohiniId || "");
  const [gicAccountExists, setGicAccountExists] = useState<"Yes" | "No" | "">(
    initialData?.gicAccountExists || ""
  );
  const [gicRegisteredEmail, setGicRegisteredEmail] = useState(
    initialData?.gicRegisteredEmail || ""
  );

  // Speciality (Outside Options)
  const isInitialSingle =
    initialData?.speciality?.includes("ENT") ||
    initialData?.speciality?.includes("Ophthalmology") ||
    initialData?.specialityMode === "Single";

  const [specialityMode, setSpecialityMode] = useState<"Multi Speciality" | "Single">(
    isInitialSingle ? "Single" : "Multi Speciality"
  );
  const [singleSpecialityType, setSingleSpecialityType] = useState(
    isInitialSingle ? initialData?.speciality || initialData?.singleSpecialityType || "" : ""
  );
  const [speciality, setSpeciality] = useState(
    initialData?.speciality || (isInitialSingle ? initialData?.singleSpecialityType || "" : "Multi Speciality")
  );

  // Profile & Classification
  const [hospitalName, setHospitalName] = useState(initialData?.hospitalName || "");
  const [providerCategory, setProviderCategory] = useState<"Hospital" | "Day Care" | "">(
    initialData?.providerCategory || ""
  );
  const [providerStream, setProviderStream] = useState<
    "Allopathy" | "Ayush" | "Allopathy and Ayush" | ""
  >(initialData?.providerStream || "");
  const [natureOfOwnership, setNatureOfOwnership] = useState(initialData?.natureOfOwnership || "");

  // Address & Location
  const [address1, setAddress1] = useState(initialData?.address1 || "");
  const [address2, setAddress2] = useState(initialData?.address2 || "");
  const [address3, setAddress3] = useState(initialData?.address3 || "");
  const [city, setCity] = useState(initialData?.city || "");
  const [state, setState] = useState(initialData?.state || "");
  const [pincode, setPincode] = useState(initialData?.pincode || "");
  const [latitude, setLatitude] = useState(initialData?.latitude || "");
  const [longitude, setLongitude] = useState(initialData?.longitude || "");

  // Aspirational District
  const [inAspirationalDistrict, setInAspirationalDistrict] = useState<"Yes" | "No" | "">(
    initialData?.inAspirationalDistrict || ""
  );
  const [selectedDistrict, setSelectedDistrict] = useState<AspirationalDistrict | null>(
    initialData?.selectedDistrict || null
  );
  const [districtSearch, setDistrictSearch] = useState("");
  const [isDistrictDropdownOpen, setIsDistrictDropdownOpen] = useState(false);
  const districtDropdownRef = useRef<HTMLDivElement>(null);

  // Licensing & Registrations
  const [panNumber, setPanNumber] = useState(initialData?.panNumber || "");
  const [regnNumber, setRegnNumber] = useState(initialData?.regnNumber || "");
  const [licensingLaw, setLicensingLaw] = useState(initialData?.licensingLaw || "");
  const [otherLicensingLaw, setOtherLicensingLaw] = useState(initialData?.otherLicensingLaw || "");
  const [authorityAgency, setAuthorityAgency] = useState(initialData?.authorityAgency || "");
  const [registeredWithHfr, setRegisteredWithHfr] = useState<"Yes" | "No" | "">(
    initialData?.registeredWithHfr || ""
  );
  const [hfrNumber, setHfrNumber] = useState(initialData?.hfrNumber || "");

  // Statutory Compliances
  const [pharmacy, setPharmacy] = useState<"Yes" | "No" | "Not Applicable" | "">(
    initialData?.pharmacy || ""
  );
  const [fireNoc, setFireNoc] = useState<"Yes" | "No" | "">(initialData?.fireNoc || "");
  const [stateCertificate, setStateCertificate] = useState<"Yes" | "No" | "">(
    initialData?.stateCertificate || ""
  );
  const [pollutionControl, setPollutionControl] = useState<"Yes" | "No" | "">(
    initialData?.pollutionControl || ""
  );
  const [bmwManagement, setBmwManagement] = useState<"Yes" | "No" | "">(
    initialData?.bmwManagement || ""
  );
  const [govCompliance, setGovCompliance] = useState<"Yes" | "No" | "">(
    initialData?.govCompliance || ""
  );

  // Accreditations & Services
  const [nabhAccreditation, setNabhAccreditation] = useState<"Yes" | "No" | "">(
    initialData?.nabhAccreditation || ""
  );
  const [nabhType, setNabhType] = useState(initialData?.nabhType || "");
  const [jciAccreditation, setJciAccreditation] = useState<"Yes" | "No" | "">(
    initialData?.jciAccreditation || ""
  );
  const [dailyMedicalRecords, setDailyMedicalRecords] = useState<"Yes" | "No" | "">(
    initialData?.dailyMedicalRecords || ""
  );
  const [cashlessHelpdesk, setCashlessHelpdesk] = useState<"Yes" | "No" | "">(
    initialData?.cashlessHelpdesk || ""
  );

  // Contact Info
  const [contactName, setContactName] = useState(initialData?.contactName || "");
  const [contactNumber, setContactNumber] = useState(initialData?.contactNumber || "");
  const [contactEmail, setContactEmail] = useState(initialData?.contactEmail || "");

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        districtDropdownRef.current &&
        !districtDropdownRef.current.contains(event.target as Node)
      ) {
        setIsDistrictDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredDistricts = ASPIRATIONAL_DISTRICTS.filter((d) =>
    `${d.district} ${d.state}`.toLowerCase().includes(districtSearch.toLowerCase())
  );

  const [coreDocuments, setCoreDocuments] = useState<
    Record<string, { fileName: string; file?: File }>
  >(initialData?.coreDocuments || {});
  const [missingCoreDocs, setMissingCoreDocs] = useState<string[]>([]);

  const handleCoreDocUpload = (doc: string, file: File | undefined) => {
    if (!file) return;
    setCoreDocuments((prev) => ({
      ...prev,
      [doc]: { fileName: file.name, file },
    }));
    setMissingCoreDocs((prev) => prev.filter((d) => d !== doc));
  };

  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    rohini: true,
    coreDocs: true,
    profile: true,
    location: false,
    licensing: false,
    compliances: false,
    accreditations: false,
    contact: false,
  });

  const SECTION_KEYS = [
    "rohini",
    "coreDocs",
    "profile",
    "location",
    "licensing",
    "compliances",
    "accreditations",
    "contact",
  ] as const;

  const toggleSection = (key: string) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const allExpanded = SECTION_KEYS.every((k) => openSections[k]);
  const toggleAllSections = () => {
    const next = !allExpanded;
    const updated: Record<string, boolean> = {};
    SECTION_KEYS.forEach((k) => {
      updated[k] = next;
    });
    setOpenSections(updated);
  };

  const openAndAlert = (sectionKey: string, message: string) => {
    setOpenSections((prev) => ({ ...prev, [sectionKey]: true }));
    alert(message);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Rohini validation
    if (!rohiniId.trim() || rohiniId.trim().length !== 13) {
      openAndAlert("rohini", "Please enter a valid 13-digit Rohini ID.");
      return;
    }
    if (!gicAccountExists) {
      openAndAlert("rohini", "Please indicate whether a GIC account with this Rohini ID already exists.");
      return;
    }
    if (gicAccountExists === "Yes" && !gicRegisteredEmail.trim()) {
      openAndAlert("rohini", "Please provide the Email ID registered on GIC.");
      return;
    }

    // Core documents validation
    const missingDocs = INITIAL_MANDATORY_DOCUMENTS.filter(
      (doc) => !coreDocuments[doc]?.fileName
    );
    if (missingDocs.length > 0) {
      setMissingCoreDocs(missingDocs);
      openAndAlert(
        "coreDocs",
        `Please upload all 3 core hospital documents: ${missingDocs.join(", ")}.`
      );
      return;
    }

    // Profile & Speciality validation
    if (specialityMode === "Single" && !singleSpecialityType) {
      openAndAlert("profile", "Please select the Single Speciality type (ENT or Ophthalmology).");
      return;
    }
    if (!hospitalName.trim()) {
      openAndAlert("profile", "Please enter the Hospital/Daycare Centre Name.");
      return;
    }
    if (!providerCategory) {
      openAndAlert("profile", "Please select the Provider Category.");
      return;
    }
    if (!providerStream) {
      openAndAlert("profile", "Please select the Provider Stream.");
      return;
    }
    if (!natureOfOwnership) {
      openAndAlert("profile", "Please select the Nature of Ownership.");
      return;
    }

    // Location validation
    if (!address1.trim() || !address2.trim() || !city.trim() || !state || !pincode.trim()) {
      openAndAlert("location", "Please complete all required Hospital Location & Address fields.");
      return;
    }
    if (!inAspirationalDistrict) {
      openAndAlert("location", "Please indicate if the facility is in an Aspirational District.");
      return;
    }
    if (inAspirationalDistrict === "Yes" && !selectedDistrict) {
      openAndAlert("location", "Please select the Aspirational District from the dropdown.");
      return;
    }
    if (!latitude.trim() || !longitude.trim()) {
      openAndAlert("location", "Please enter Latitude and Longitude coordinates.");
      return;
    }

    // Licensing validation
    if (!panNumber.trim() || !regnNumber.trim() || !licensingLaw || !authorityAgency.trim()) {
      openAndAlert("licensing", "Please complete all required Licensing & Statutory Registration fields.");
      return;
    }
    if (licensingLaw === "Others" && !otherLicensingLaw.trim()) {
      openAndAlert("licensing", "Please state the law under which your Hospital/Daycare Centre is Licensed.");
      return;
    }
    if (!registeredWithHfr) {
      openAndAlert("licensing", "Please indicate if the facility is registered with HFR.");
      return;
    }
    if (registeredWithHfr === "Yes" && !hfrNumber.trim()) {
      openAndAlert("licensing", "Please provide the HFR National Identification Number.");
      return;
    }

    // Compliances validation
    if (!pharmacy) {
      openAndAlert("compliances", "Please specify the Pharmacy compliance status.");
      return;
    }
    if (!fireNoc) {
      openAndAlert("compliances", "Please specify Fire NOC compliance.");
      return;
    }
    if (!stateCertificate) {
      openAndAlert("compliances", "Please specify State level certificate compliance.");
      return;
    }
    if (!pollutionControl) {
      openAndAlert("compliances", "Please specify Pollution Control compliance.");
      return;
    }
    if (!bmwManagement) {
      openAndAlert("compliances", "Please specify BMW management compliance.");
      return;
    }
    if (!govCompliance) {
      openAndAlert("compliances", "Please specify compliance with Government circulars and orders.");
      return;
    }

    // Accreditations validation
    if (!nabhAccreditation) {
      openAndAlert("accreditations", "Please specify NABH accreditation status.");
      return;
    }
    if (nabhAccreditation === "Yes" && !nabhType) {
      openAndAlert("accreditations", "Please select the NABH Accreditation Type.");
      return;
    }
    if (!jciAccreditation) {
      openAndAlert("accreditations", "Please specify JCI accreditation status.");
      return;
    }
    if (!dailyMedicalRecords) {
      openAndAlert("accreditations", "Please specify whether daily medical records are maintained.");
      return;
    }
    if (!cashlessHelpdesk) {
      openAndAlert("accreditations", "Please specify whether the hospital has a Cashless Helpdesk.");
      return;
    }

    // Contact validation
    if (!contactName.trim() || !contactNumber.trim() || !contactEmail.trim()) {
      openAndAlert("contact", "Please complete all Hospital Contact Person fields.");
      return;
    }

    const finalSpeciality =
      specialityMode === "Single" ? singleSpecialityType : "Multi Speciality";

    onNext({
      rohiniId: rohiniId.trim(),
      gicAccountExists,
      gicRegisteredEmail: gicAccountExists === "Yes" ? gicRegisteredEmail.trim() : "",
      speciality: finalSpeciality,
      specialityMode,
      singleSpecialityType,
      hospitalName,
      address1,
      address2,
      address3,
      city,
      inAspirationalDistrict,
      selectedDistrict,
      state,
      pincode,
      panNumber,
      regnNumber,
      licensingLaw,
      otherLicensingLaw,
      authorityAgency,
      registeredWithHfr,
      hfrNumber,
      providerCategory,
      providerStream,
      natureOfOwnership,
      pharmacy,
      fireNoc,
      stateCertificate,
      pollutionControl,
      bmwManagement,
      govCompliance,
      nabhAccreditation,
      nabhType,
      jciAccreditation,
      dailyMedicalRecords,
      cashlessHelpdesk,
      contactName,
      contactNumber,
      contactEmail,
      latitude,
      longitude,
      coreDocuments,
    });
  };

  const inputClass =
    "w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-[#2196F3]/20 focus:border-[#2196F3] outline-none text-sm text-gray-900 placeholder:text-gray-400 transition-all shadow-2xs";
  const labelClass = "block text-sm font-medium text-gray-800 mb-1.5";

  const renderSectionHeader = (
    sectionKey: string,
    icon: React.ReactNode,
    title: string,
    subtitle: string
  ) => {
    const isOpen = !!openSections[sectionKey];
    return (
      <div
        role="button"
        tabIndex={0}
        onClick={() => toggleSection(sectionKey)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleSection(sectionKey);
          }
        }}
        className="flex items-center justify-between gap-3 px-5 py-4 bg-gray-50/70 hover:bg-gray-100/70 transition-colors cursor-pointer select-none"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1976D2] border border-blue-100 flex items-center justify-center shrink-0">
            {icon}
          </div>
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-bold text-gray-900 truncate">{title}</h3>
            <p className="text-xs text-gray-500 truncate">{subtitle}</p>
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-gray-500">
          Expand each section below to complete your hospital&apos;s general information.
        </p>
        <button
          type="button"
          onClick={toggleAllSections}
          className="text-xs font-semibold text-[#1976D2] hover:text-[#1565C0] px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100/70 border border-blue-200 transition-colors shrink-0"
        >
          {allExpanded ? "Collapse All" : "Expand All"}
        </button>
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 0. Rohini ID & GIC Account Verification (Requested at top)    */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          "rohini",
          <FileText className="w-4 h-4 text-[#2196F3]" />,
          "ROHINI ID & GIC Account",
          "Registry of Hospitals in Network of Insurance (ROHINI) credentials"
        )}
        {openSections.rohini && (
          <div className="p-5 border-t border-gray-100 space-y-5">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Rohini ID - Numeric text - 13 digits */}
          <div>
            <label className={labelClass}>
              Rohini ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={13}
              value={rohiniId}
              onChange={(e) => setRohiniId(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter 13-digit Rohini ID"
              className={inputClass}
            />
            <p className="text-[11px] text-gray-500 mt-1">Numeric text — exactly 13 digits</p>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
              <ContextualHelpLink
                slug="how-to-apply-for-rohini-id"
                label="How to apply for a ROHINI ID"
                className="mt-0!"
              />
              <a
                href="https://rohini.iib.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#1976D2] hover:underline"
              >
                <span>IIB ROHINI Portal (rohini.iib.gov.in)</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Does a GIC account with this Rohini ID already exist? */}
          <div>
            <label className={labelClass}>
              Does a GIC account with this Rohini ID already exist?{" "}
              <span className="text-red-500">*</span>
            </label>
            <div className="inline-flex p-1 bg-gray-100 rounded-xl border border-gray-200 mt-1">
              {(["Yes", "No"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setGicAccountExists(opt);
                    if (opt === "No") setGicRegisteredEmail("");
                  }}
                  className={`px-6 py-2 rounded-lg text-xs font-semibold transition-all ${
                    gicAccountExists === opt
                      ? "bg-[#2196F3] text-white shadow-2xs"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* If Yes, show: Email ID registered on GIC */}
        {gicAccountExists === "Yes" && (
          <div className="pt-2 animate-in fade-in duration-200">
            <label className={labelClass}>
              Email ID registered on GIC <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              required
              value={gicRegisteredEmail}
              onChange={(e) => setGicRegisteredEmail(e.target.value)}
              placeholder="Enter email ID registered on GIC portal"
              className={inputClass}
            />
          </div>
        )}
          </div>
        )}
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* Core Hospital Documents                                      */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          "coreDocs",
          <FileText className="w-4 h-4 text-[#2196F3]" />,
          "Core Hospital Documents",
          "Upload Hospital Registration Certificate, PAN Card Copy, and Cancelled Cheque"
        )}
        {openSections.coreDocs && (
          <div className="p-5 border-t border-gray-100 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs text-gray-500">
                Remaining statutory &amp; optional documents will be collected in the Documentation step after Proposed Rates.
              </p>
              <ContextualHelpLink
                slug="india-mandatory-documents-checklist"
                label="Documents checklist"
                className="mt-0!"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {INITIAL_MANDATORY_DOCUMENTS.map((doc) => {
                const uploaded = coreDocuments[doc];
                const isMissing = missingCoreDocs.includes(doc);
                return (
                  <div
                    key={doc}
                    className={`p-3.5 border rounded-xl flex flex-col justify-between gap-3 transition-all ${
                      isMissing
                        ? "border-red-300 bg-red-50/30"
                        : uploaded?.fileName
                        ? "border-emerald-200 bg-emerald-50/20"
                        : "border-gray-200 bg-gray-50/40 hover:border-gray-300"
                    }`}
                  >
                    <div>
                      <div className="text-xs sm:text-sm font-semibold text-gray-900">
                        {doc} <span className="text-red-500">*</span>
                      </div>
                      {uploaded?.fileName ? (
                        <div className="flex items-center gap-1.5 text-xs text-emerald-700 font-medium mt-1">
                          <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{uploaded.fileName}</span>
                        </div>
                      ) : (
                        <div className="text-[11px] text-gray-400 mt-1">
                          PDF, JPG, PNG up to 5MB
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <label className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50 cursor-pointer transition-colors shadow-2xs">
                        <Upload className="w-3.5 h-3.5 text-gray-500" />
                        <span>{uploaded?.fileName ? "Change" : "Upload"}</span>
                        <input
                          type="file"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => handleCoreDocUpload(doc, e.target.files?.[0])}
                          className="hidden"
                        />
                      </label>
                      {uploaded?.fileName && (
                        <button
                          type="button"
                          onClick={() => {
                            setCoreDocuments((prev) => {
                              const next = { ...prev };
                              delete next[doc];
                              return next;
                            });
                          }}
                          className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50"
                          title="Remove file"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 1. Facility Profile & Speciality                             */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          "profile",
          <Building2 className="w-4 h-4 text-[#2196F3]" />,
          "Hospital Profile & Speciality",
          "Basic facility details, hospital categorization, and ownership structure"
        )}
        {openSections.profile && (
          <div className="p-5 border-t border-gray-100 space-y-5">

        {/* Speciality Options Outside (Directly accessible without modal) */}
        <div>
          <label className={labelClass}>
            Hospital/Daycare Centre Speciality <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-1.5">
            {/* Multi Speciality */}
            <div
              onClick={() => {
                setSpecialityMode("Multi Speciality");
                setSpeciality("Multi Speciality");
              }}
              className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                specialityMode === "Multi Speciality"
                  ? "border-[#2196F3] bg-blue-50/50 text-gray-900 shadow-2xs"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50/50"
              }`}
            >
              <div
                className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                  specialityMode === "Multi Speciality"
                    ? "border-[#2196F3] bg-[#2196F3]"
                    : "border-gray-300 bg-white"
                }`}
              >
                {specialityMode === "Multi Speciality" && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">Multi Speciality</div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Offers multiple clinical, medical, and surgical specialties
                </p>
              </div>
            </div>

            {/* Single Speciality */}
            <div
              onClick={() => {
                setSpecialityMode("Single");
                setSpeciality(singleSpecialityType || "Single Speciality");
              }}
              className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                specialityMode === "Single"
                  ? "border-[#2196F3] bg-blue-50/50 text-gray-900 shadow-2xs"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300 hover:bg-gray-50/50"
              }`}
            >
              <div
                className={`mt-0.5 w-4 h-4 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                  specialityMode === "Single"
                    ? "border-[#2196F3] bg-[#2196F3]"
                    : "border-gray-300 bg-white"
                }`}
              >
                {specialityMode === "Single" && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>
              <div>
                <div className="text-sm font-semibold text-gray-900">Single Speciality</div>
                <p className="text-xs text-gray-500 mt-0.5">
                  Dedicated facility for single clinical domain (ENT or Eye Care)
                </p>
              </div>
            </div>
          </div>

          {/* If Single Speciality, choose the type of Speciality */}
          {specialityMode === "Single" && (
            <div className="mt-3 pt-2 animate-in fade-in duration-200">
              <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                If Single Speciality, choose the type of Speciality{" "}
                <span className="text-red-500">*</span>
              </label>
              <select
                required
                value={singleSpecialityType}
                onChange={(e) => {
                  setSingleSpecialityType(e.target.value);
                  setSpeciality(e.target.value || "Single Speciality");
                }}
                className={inputClass}
              >
                <option value="">Select the Specialty Type</option>
                <option value="ENT (Ear, Nose, and Throat)">ENT (Ear, Nose, and Throat)</option>
                <option value="Ophthalmology (Eye Care)">Ophthalmology (Eye Care)</option>
              </select>
            </div>
          )}
        </div>

        {/* Hospital Name */}
        <div>
          <label className={labelClass}>
            Hospital/Daycare Centre Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={hospitalName}
            onChange={(e) => setHospitalName(e.target.value)}
            placeholder="Enter Hospital / Daycare Centre Name"
            className={inputClass}
          />
        </div>

        {/* Provider Category, Provider Stream & Nature of Ownership */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          {/* Provider Category */}
          <div>
            <label className={labelClass}>
              Provider Category <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={providerCategory}
              onChange={(e) => setProviderCategory(e.target.value)}
              className={inputClass}
            >
              <option value="">Select Provider Category</option>
              <option value="Hospital">Hospital</option>
              <option value="Day Care">Day Care</option>
            </select>
          </div>

          {/* Provider Stream */}
          <div>
            <label className={labelClass}>
              Provider Stream <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={providerStream}
              onChange={(e) => setProviderStream(e.target.value)}
              className={inputClass}
            >
              <option value="">Select Provider Stream</option>
              <option value="Allopathy">Allopathy</option>
              <option value="Ayush">Ayush</option>
              <option value="Allopathy and Ayush">Allopathy and Ayush</option>
            </select>
          </div>

          {/* Nature of Ownership */}
          <div>
            <label className={labelClass}>
              Nature of Ownership of the Hospital <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={natureOfOwnership}
              onChange={(e) => setNatureOfOwnership(e.target.value)}
              className={inputClass}
            >
              <option value="">Select Nature of Ownership</option>
              {OWNERSHIP_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>
          </div>
        )}
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 2. Hospital Location & Geographic Coordinates                */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          "location",
          <MapPin className="w-4 h-4 text-[#2196F3]" />,
          "Hospital Location & Address",
          "Registered physical address, district classification, and GPS coordinates"
        )}
        {openSections.location && (
          <div className="p-5 border-t border-gray-100 space-y-5">

        {/* Address Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>
              Address 1: Door/Block Number and building name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={address1}
              onChange={(e) => setAddress1(e.target.value)}
              placeholder="e.g. Plot No. 12, Tower A"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              Address 2: Street Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={address2}
              onChange={(e) => setAddress2(e.target.value)}
              placeholder="e.g. Ring Road, Sector 5"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Address 3: Location / Landmark</label>
            <input
              type="text"
              value={address3}
              onChange={(e) => setAddress3(e.target.value)}
              placeholder="e.g. Near Central Park"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              City <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter City"
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>
              State <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={state}
              onChange={(e) => setState(e.target.value)}
              className={inputClass}
            >
              <option value="">Select State</option>
              {INDIA_STATES.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>
              Pincode <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={6}
              value={pincode}
              onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
              placeholder="6-digit pincode"
              className={inputClass}
            />
          </div>
        </div>

        {/* Aspirational District Card (exact text, subtext removed, complete list) */}
        <div className="p-4 bg-gray-50/70 border border-gray-200/80 rounded-2xl space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-gray-900">
                Is the Hospital/Daycare Centre situated in any of the Aspirational Districts listed in{" "}
                <a
                  href="https://commonpanel.gicouncil.in/aspirational-districts.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#2196F3] underline hover:text-[#1976D2] transition-colors"
                >
                  Annexure
                </a>
                ? <span className="text-red-500">*</span>
              </div>
            </div>

            <div className="inline-flex p-1 bg-white rounded-xl border border-gray-200 shrink-0">
              {(["Yes", "No"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setInAspirationalDistrict(opt);
                    if (opt === "No") setSelectedDistrict(null);
                  }}
                  className={`px-5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    inAspirationalDistrict === opt
                      ? "bg-[#2196F3] text-white shadow-2xs"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {/* Conditional Searchable Dropdown with Complete 115 Districts */}
          {inAspirationalDistrict === "Yes" && (
            <div ref={districtDropdownRef} className="relative pt-2">
              <label className={labelClass}>
                Select Aspirational District <span className="text-red-500">*</span>
              </label>
              <div
                onClick={() => setIsDistrictDropdownOpen(!isDistrictDropdownOpen)}
                className="w-full px-3.5 py-2.5 border border-gray-300 rounded-xl bg-white flex items-center justify-between cursor-pointer hover:border-gray-400 text-sm transition-all shadow-2xs"
              >
                <span
                  className={selectedDistrict ? "text-gray-900 font-medium" : "text-gray-400"}
                >
                  {selectedDistrict
                    ? `${selectedDistrict.district}, ${selectedDistrict.state}`
                    : "Search and select district"}
                </span>
                <ChevronDown className="w-4 h-4 text-gray-400" />
              </div>

              {isDistrictDropdownOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 z-20 bg-white border border-gray-200 rounded-2xl shadow-xl max-h-64 overflow-auto p-2 animate-in fade-in zoom-in-95 duration-100">
                  <div className="relative mb-2">
                    <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-gray-400" />
                    <input
                      type="text"
                      placeholder="Search district or state..."
                      value={districtSearch}
                      onChange={(e) => setDistrictSearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full pl-9 pr-3 py-1.5 border border-gray-200 rounded-lg text-xs outline-none focus:border-[#2196F3]"
                      autoFocus
                    />
                  </div>
                  <div className="space-y-1">
                    {filteredDistricts.map((item) => (
                      <div
                        key={`${item.district}-${item.state}`}
                        onClick={() => {
                          setSelectedDistrict(item);
                          setIsDistrictDropdownOpen(false);
                        }}
                        className="p-2 hover:bg-blue-50/80 rounded-lg cursor-pointer transition-colors"
                      >
                        <div className="text-xs font-bold text-gray-900">{item.district}</div>
                        <div className="text-[11px] text-gray-500">{item.state}</div>
                      </div>
                    ))}
                    {filteredDistricts.length === 0 && (
                      <div className="p-3 text-xs text-gray-400 text-center">
                        No districts found
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* GPS Coordinates */}
        <div>
          <label className={labelClass}>
            Hospital GPS Coordinates <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                required
                placeholder="Latitude (e.g. 28.338774)"
                value={latitude}
                onChange={(e) => setLatitude(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <input
                type="text"
                required
                placeholder="Longitude (e.g. 77.320560)"
                value={longitude}
                onChange={(e) => setLongitude(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>
          </div>
        )}
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 3. Licensing & Statutory Registrations                       */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          "licensing",
          <FileText className="w-4 h-4 text-[#2196F3]" />,
          "Licensing & Statutory Registrations",
          "PAN, official state registration, licensing statutes, and HFR credentials"
        )}
        {openSections.licensing && (
          <div className="p-5 border-t border-gray-100 space-y-5">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>
              Hospital/Daycare Centre PAN Number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              maxLength={10}
              placeholder="e.g. AAACP1234F"
              value={panNumber}
              onChange={(e) => setPanNumber(e.target.value.toUpperCase())}
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Hospital/Daycare center REGN number <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="Registration Number"
              value={regnNumber}
              onChange={(e) => setRegnNumber(e.target.value)}
              className={inputClass}
            />
          </div>
        </div>

        {/* Licensing Law */}
        <div>
          <label className={labelClass}>
            Mention the relevant law under which your Hospital/Daycare Centre is Licensed{" "}
            <span className="text-red-500">*</span>
          </label>
          <select
            required
            value={licensingLaw}
            onChange={(e) => setLicensingLaw(e.target.value)}
            className={inputClass}
          >
            <option value="">Choose relevant law</option>
            {LICENSING_LAWS.map((law) => (
              <option key={law} value={law}>
                {law}
              </option>
            ))}
          </select>
        </div>

        {licensingLaw === "Others" && (
          <div className="animate-in fade-in duration-200">
            <label className={labelClass}>
              If 'Others', please state the relevant licensing law{" "}
              <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={otherLicensingLaw}
              onChange={(e) => setOtherLicensingLaw(e.target.value)}
              placeholder="State the applicable law or registration act"
              className={inputClass}
            />
          </div>
        )}

        {/* Authority / Agency */}
        <div>
          <label className={labelClass}>
            Please state the Authority/Agency with whom the Hospital is registered as required
            under law <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={authorityAgency}
            onChange={(e) => setAuthorityAgency(e.target.value)}
            placeholder="e.g. Directorate of Health Services / Municipal Corporation"
            className={inputClass}
          />
        </div>

        {/* HFR Registration */}
        <div className="p-4 bg-gray-50/70 border border-gray-200/80 rounded-2xl space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-gray-900">
                Is your Hospital registered with the National Health Facility Registry (HFR)?{" "}
                <span className="text-red-500">*</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">
                Ayushman Bharat Digital Mission (ABDM) registry identification
              </p>
              <ContextualHelpLink
                slug="india-hfr-nabh-and-licensing-guide"
                label="HFR, NABH & state licensing guide"
              />
            </div>

            <div className="inline-flex p-1 bg-white rounded-xl border border-gray-200 shrink-0">
              {(["Yes", "No"] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setRegisteredWithHfr(opt);
                    if (opt === "No") setHfrNumber("");
                  }}
                  className={`px-5 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    registeredWithHfr === opt
                      ? "bg-[#2196F3] text-white shadow-2xs"
                      : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          {registeredWithHfr === "Yes" && (
            <div className="pt-2 animate-in fade-in duration-200">
              <label className={labelClass}>
                HFR National Identification Number <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                value={hfrNumber}
                onChange={(e) => setHfrNumber(e.target.value)}
                placeholder="Enter HFR ID (e.g. IN12345678)"
                className={inputClass}
              />
            </div>
          )}
        </div>
          </div>
        )}
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 4. Statutory Compliances & Environmental Clearances         */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          "compliances",
          <ShieldCheck className="w-4 h-4 text-[#2196F3]" />,
          "Statutory Compliances & Clearances",
          "Confirm valid statutory certifications, environmental clearances, and legal compliances"
        )}
        {openSections.compliances && (
          <div className="p-5 border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                {
                  label: "In-house Pharmacy",
                  desc: "Licensed pharmacy within premises",
                  value: pharmacy,
                  setter: setPharmacy,
                  options: ["Yes", "No", "Not Applicable"] as const,
                },
                {
                  label: "Fire NOC",
                  desc: "Valid fire safety clearance",
                  value: fireNoc,
                  setter: setFireNoc,
                  options: ["Yes", "No"] as const,
                },
                {
                  label: "State Level Certificate",
                  desc: "DMHO / Clinical Establishment reg.",
                  value: stateCertificate,
                  setter: setStateCertificate,
                  options: ["Yes", "No"] as const,
                },
                {
                  label: "Pollution Control Consent",
                  desc: "State Pollution Control Board NOC",
                  value: pollutionControl,
                  setter: setPollutionControl,
                  options: ["Yes", "No"] as const,
                },
                {
                  label: "BMW Management",
                  desc: "Biomedical waste disposal tie-up",
                  value: bmwManagement,
                  setter: setBmwManagement,
                  options: ["Yes", "No"] as const,
                },
                {
                  label: "Govt. Circulars & Legal Compliances",
                  desc: "Compliance with govt. circulars & orders",
                  value: govCompliance,
                  setter: setGovCompliance,
                  options: ["Yes", "No"] as const,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-xl border border-gray-200 bg-gray-50/40 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-semibold text-gray-900">
                      {item.label} <span className="text-red-500">*</span>
                    </div>
                    <p className="text-[11px] text-gray-500 truncate">{item.desc}</p>
                  </div>
                  <div className="inline-flex p-0.5 bg-white rounded-lg border border-gray-200 shrink-0">
                    {item.options.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => (item.setter as (v: any) => void)(opt)}
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold transition-all ${
                          item.value === opt
                            ? "bg-[#2196F3] text-white shadow-2xs"
                            : "text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        {opt === "Not Applicable" ? "N/A" : opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 5. Quality Accreditations & Hospital Services               */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          "accreditations",
          <Award className="w-4 h-4 text-[#2196F3]" />,
          "Accreditations & Quality Services",
          "NABH/JCI accreditation status, daily medical records, and cashless helpdesk"
        )}
        {openSections.accreditations && (
          <div className="p-5 border-t border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {/* NABH Accreditation Card */}
              <div className="p-3 rounded-xl border border-gray-200 bg-gray-50/40 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-gray-900">
                      NABH Accreditation <span className="text-red-500">*</span>
                    </div>
                    <p className="text-[11px] text-gray-500">Accredited by NABH</p>
                  </div>
                  <div className="inline-flex p-0.5 bg-white rounded-lg border border-gray-200 shrink-0">
                    {(["Yes", "No"] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setNabhAccreditation(opt);
                          if (opt === "No") setNabhType("");
                        }}
                        className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                          nabhAccreditation === opt
                            ? "bg-[#2196F3] text-white shadow-2xs"
                            : "text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {nabhAccreditation === "Yes" && (
                  <select
                    required
                    value={nabhType}
                    onChange={(e) => setNabhType(e.target.value)}
                    className="w-full px-3 py-1.5 bg-white border border-gray-300 rounded-lg text-xs font-medium outline-none focus:border-[#2196F3]"
                  >
                    <option value="">Select NABH Accreditation Type</option>
                    {NABH_ACCREDITATION_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {[
                {
                  label: "JCI Accreditation",
                  desc: "Joint Commission International",
                  value: jciAccreditation,
                  setter: setJciAccreditation,
                },
                {
                  label: "Daily Medical Records",
                  desc: "Maintenance of daily medical records",
                  value: dailyMedicalRecords,
                  setter: setDailyMedicalRecords,
                },
                {
                  label: "Cashless Helpdesk",
                  desc: "Dedicated desk for cashless claims",
                  value: cashlessHelpdesk,
                  setter: setCashlessHelpdesk,
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-3 rounded-xl border border-gray-200 bg-gray-50/40 flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-xs sm:text-sm font-semibold text-gray-900">
                      {item.label} <span className="text-red-500">*</span>
                    </div>
                    <p className="text-[11px] text-gray-500">{item.desc}</p>
                  </div>
                  <div className="inline-flex p-0.5 bg-white rounded-lg border border-gray-200 shrink-0">
                    {(["Yes", "No"] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => item.setter(opt)}
                        className={`px-3 py-1 rounded-md text-xs font-semibold transition-all ${
                          item.value === opt
                            ? "bg-[#2196F3] text-white shadow-2xs"
                            : "text-gray-600 hover:text-gray-900"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ───────────────────────────────────────────────────────────── */}
      {/* 6. Hospital Contact Person                                  */}
      {/* ───────────────────────────────────────────────────────────── */}
      <div className="bg-white rounded-2xl border border-gray-200/80 overflow-hidden shadow-2xs">
        {renderSectionHeader(
          "contact",
          <Phone className="w-4 h-4 text-[#2196F3]" />,
          "Hospital Contact Person",
          "Designated nodal officer or liaison for empanelment communications"
        )}
        {openSections.contact && (
          <div className="p-5 border-t border-gray-100 space-y-5">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>
              Hospital/Daycare Centre Contact Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              placeholder="Full name of contact person"
              className={inputClass}
            />
          </div>

          <div>
            <label className={labelClass}>
              Hospital/Daycare Centre Contact Number <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              required
              value={contactNumber}
              onChange={(e) => setContactNumber(e.target.value)}
              placeholder="e.g. +91 98765 43210"
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className={labelClass}>
            Hospital/Daycare Centre Email ID (Contact Email) <span className="text-red-500">*</span>
          </label>
          <input
            type="email"
            required
            value={contactEmail}
            onChange={(e) => setContactEmail(e.target.value)}
            placeholder="e.g. contact@hospital.org"
            className={inputClass}
          />
        </div>
          </div>
        )}
      </div>

      {/* Buttons */}
      <IndiaFormButtons onBack={onBack} isFirstStep={isFirstStep} submitText="Save and Continue" />
    </form>
  );
}
