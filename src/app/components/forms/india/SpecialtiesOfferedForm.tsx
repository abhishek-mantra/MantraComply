import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { IndiaFormButtons } from "./IndiaFormButtons";
import { ContextualHelpLink } from "../../shared/ContextualHelpLink";
import { MEDICAL_SPECIALTIES } from "../../../config/indiaGicConfig";

interface SpecialtiesOfferedFormProps {
  initialData?: any;
  onNext: (data: any) => void;
  onBack?: () => void;
  isFirstStep?: boolean;
}

export function SpecialtiesOfferedForm({
  initialData,
  onNext,
  onBack,
  isFirstStep = false,
}: SpecialtiesOfferedFormProps) {
  const [offerSpecialities, setOfferSpecialities] = useState<"Yes" | "No" | "">(
    initialData?.offerSpecialities || "Yes"
  );

  // Initialize all 20 specialties with previous data or "No"
  const [specialtyChoices, setSpecialtyChoices] = useState<Record<string, "Yes" | "No">>(() => {
    const initial: Record<string, "Yes" | "No"> = {};
    MEDICAL_SPECIALTIES.forEach((spec) => {
      initial[spec] = initialData?.specialtyChoices?.[spec] || "No";
    });
    return initial;
  });

  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedSpecialties = MEDICAL_SPECIALTIES.filter(
    (spec) => specialtyChoices[spec] === "Yes"
  );

  const filteredSpecialties = MEDICAL_SPECIALTIES.filter((spec) =>
    spec.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleOfferChange = (opt: "Yes" | "No") => {
    setOfferSpecialities(opt);
    if (opt === "No") {
      const allNo: Record<string, "Yes" | "No"> = {};
      MEDICAL_SPECIALTIES.forEach((spec) => {
        allNo[spec] = "No";
      });
      setSpecialtyChoices(allNo);
      setIsOpen(false);
    }
  };

  const toggleSpecialty = (spec: string) => {
    if (offerSpecialities === "No") return;
    setSpecialtyChoices((prev) => ({
      ...prev,
      [spec]: prev[spec] === "Yes" ? "No" : "Yes",
    }));
  };

  const handleSelectAll = () => {
    if (offerSpecialities === "No") return;
    const allYes: Record<string, "Yes" | "No"> = {};
    MEDICAL_SPECIALTIES.forEach((spec) => {
      allYes[spec] = "Yes";
    });
    setSpecialtyChoices(allYes);
  };

  const handleClearAll = () => {
    if (offerSpecialities === "No") return;
    const allNo: Record<string, "Yes" | "No"> = {};
    MEDICAL_SPECIALTIES.forEach((spec) => {
      allNo[spec] = "No";
    });
    setSpecialtyChoices(allNo);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!offerSpecialities) {
      alert("Please indicate whether your facility offers medical specialities.");
      return;
    }

    if (offerSpecialities === "Yes" && selectedSpecialties.length === 0) {
      alert("Please select at least one medical specialty offered by your facility.");
      return;
    }

    onNext({
      offerSpecialities,
      specialtyChoices,
    });
  };

  const isDisabled = offerSpecialities === "No";

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Top box: Does your facility offer medical specialities */}
      <div className="p-4 bg-[#E3F2FD]/40 border border-[#90CAF9]/80 rounded-2xl">
        <label className="block text-sm font-semibold text-gray-900 mb-2">
          Does your facility offer medical specialities? <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-4">
          {(["Yes", "No"] as const).map((opt) => (
            <label
              key={opt}
              className={`flex items-center gap-2 px-4 py-2 border rounded-xl cursor-pointer transition-all ${
                offerSpecialities === opt
                  ? "border-[#2196F3] bg-white text-[#1976D2] font-semibold shadow-2xs"
                  : "border-gray-200 bg-white/70 hover:bg-white text-gray-700"
              }`}
            >
              <input
                type="radio"
                name="offerSpecialities"
                value={opt}
                required
                checked={offerSpecialities === opt}
                onChange={() => handleOfferChange(opt)}
                className="w-4 h-4 text-[#2196F3] focus:ring-[#2196F3]"
              />
              <span className="text-sm font-medium">{opt}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Multi-select Medical Specialties */}
      <div className={`space-y-3 transition-opacity ${isDisabled ? "opacity-50 pointer-events-none select-none" : ""}`}>
        <div className="flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Medical Specialties <span className="text-red-500">*</span>
            </h3>
            <p className="text-xs text-gray-500 mt-0.5">
              Select all medical specialties offered by your facility from the list below.
            </p>
            <ContextualHelpLink
              slug="india-staff-quality-and-contacts-guide"
              label="Medical specialties & eligibility guide"
            />
          </div>
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-[#1976D2] border border-blue-200 shrink-0">
            {selectedSpecialties.length} / {MEDICAL_SPECIALTIES.length} selected
          </span>
        </div>

        {/* Multi-select Dropdown */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            disabled={isDisabled}
            onClick={() => setIsOpen((prev) => !prev)}
            className="w-full flex items-center justify-between px-4 py-3 border border-gray-300 rounded-xl bg-white text-sm text-left hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2196F3] focus:border-[#2196F3] transition-all disabled:bg-gray-100"
          >
            <span className={selectedSpecialties.length > 0 ? "text-gray-900 font-medium" : "text-gray-400"}>
              {selectedSpecialties.length > 0
                ? `${selectedSpecialties.length} medical specialt${selectedSpecialties.length === 1 ? "y" : "ies"} selected`
                : "Select medical specialties..."}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                isOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isOpen && !isDisabled && (
            <div className="absolute z-30 mt-2 w-full bg-white border border-gray-200 rounded-xl shadow-lg overflow-hidden">
              {/* Search & Bulk Actions */}
              <div className="p-2.5 border-b border-gray-100 bg-gray-50/70 space-y-2">
                <div className="relative">
                  <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search specialties..."
                    className="w-full pl-9 pr-3 py-1.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#2196F3] focus:border-[#2196F3]"
                  />
                </div>
                <div className="flex items-center justify-between text-xs px-1">
                  <button
                    type="button"
                    onClick={handleSelectAll}
                    className="font-medium text-[#1976D2] hover:underline"
                  >
                    Select all ({MEDICAL_SPECIALTIES.length})
                  </button>
                  <button
                    type="button"
                    onClick={handleClearAll}
                    className="font-medium text-gray-500 hover:text-gray-800 hover:underline"
                  >
                    Clear all
                  </button>
                </div>
              </div>

              {/* Options List */}
              <div className="max-h-64 overflow-y-auto divide-y divide-gray-100">
                {filteredSpecialties.length === 0 ? (
                  <div className="px-4 py-6 text-center text-xs text-gray-500">
                    No specialties match "{searchQuery}"
                  </div>
                ) : (
                  filteredSpecialties.map((spec) => {
                    const isChecked = specialtyChoices[spec] === "Yes";
                    return (
                      <label
                        key={spec}
                        className={`flex items-center gap-3 px-4 py-2.5 cursor-pointer transition-colors ${
                          isChecked ? "bg-blue-50/60" : "hover:bg-gray-50"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => toggleSpecialty(spec)}
                          className="sr-only"
                        />
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? "bg-[#2196F3] border-[#2196F3] text-white"
                              : "border-gray-300 bg-white"
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[2.5]" />}
                        </div>
                        <span className={`text-sm ${isChecked ? "font-semibold text-gray-900" : "text-gray-700"}`}>
                          {spec}
                        </span>
                      </label>
                    );
                  })
                )}
              </div>
            </div>
          )}
        </div>

        {/* Selected Specialties Chips */}
        {selectedSpecialties.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {selectedSpecialties.map((spec) => (
              <span
                key={spec}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#E3F2FD] text-[#1976D2] border border-[#90CAF9]/70"
              >
                {spec}
                {!isDisabled && (
                  <button
                    type="button"
                    onClick={() => toggleSpecialty(spec)}
                    aria-label={`Remove ${spec}`}
                    className="hover:bg-blue-200/70 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3 h-3" />
                  </button>
                )}
              </span>
            ))}
          </div>
        )}
      </div>

      <IndiaFormButtons onBack={onBack} isFirstStep={isFirstStep} submitText="Save and Continue" />
    </form>
  );
}
