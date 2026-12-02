import React, { useState, useMemo } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { IndiaFormButtons } from "./IndiaFormButtons";
import { ContextualHelpLink } from "../../shared/ContextualHelpLink";
import {
  GIC_PACKAGE_PROCEDURES,
  GIC_SURGERY_GRADES,
  GIC_ROOM_VISIT_CHARGES,
  GIC_ICU_CHARGES,
  GIC_INVESTIGATION_CHARGES,
  GIC_RADIOLOGY_CHARGES,
} from "../../../data/gicRatesData";

interface ProposedRatesFormProps {
  initialData?: any;
  onNext: (data: any) => void;
  onBack?: () => void;
  isFirstStep?: boolean;
  isLocked?: boolean;
}

export function ProposedRatesForm({
  initialData,
  onNext,
  onBack,
  isFirstStep = false,
  isLocked = false,
}: ProposedRatesFormProps) {
  // Package rates: procedureId -> rate
  const [packageRates, setPackageRates] = useState<Record<string, number>>(() => {
    const rates: Record<string, number> = {};
    GIC_PACKAGE_PROCEDURES.forEach((p) => {
      rates[p.id] = initialData?.packageRates?.[p.id] ?? p.defaultSingleAcRate;
    });
    return rates;
  });

  // Surgery grades: gradeIndex-particularIndex -> rate
  const [surgeryRates, setSurgeryRates] = useState<Record<string, number>>(() => {
    const rates: Record<string, number> = {};
    GIC_SURGERY_GRADES.forEach((g) => {
      g.particulars.forEach((p, pIndex) => {
        const key = `g${g.grade}_p${pIndex}`;
        rates[key] = initialData?.surgeryRates?.[key] ?? p.defaultRate;
      });
    });
    return rates;
  });

  // Room & Visit rates
  const [roomVisitRates, setRoomVisitRates] = useState<Record<string, number>>(() => {
    const rates: Record<string, number> = {};
    GIC_ROOM_VISIT_CHARGES.forEach((item) => {
      rates[item.id] = initialData?.roomVisitRates?.[item.id] ?? item.defaultRate;
    });
    return rates;
  });

  // ICU rates
  const [icuRates, setIcuRates] = useState<Record<string, number>>(() => {
    const rates: Record<string, number> = {};
    GIC_ICU_CHARGES.forEach((item) => {
      rates[item.id] = initialData?.icuRates?.[item.id] ?? item.defaultRate;
    });
    return rates;
  });

  // Investigation rates
  const [investigationRates, setInvestigationRates] = useState<Record<string, number>>(() => {
    const rates: Record<string, number> = {};
    GIC_INVESTIGATION_CHARGES.forEach((item) => {
      rates[item.id] = initialData?.investigationRates?.[item.id] ?? item.defaultRate;
    });
    return rates;
  });

  // Radiology rates
  const [radiologyRates, setRadiologyRates] = useState<Record<string, number>>(() => {
    const rates: Record<string, number> = {};
    GIC_RADIOLOGY_CHARGES.forEach((item) => {
      rates[item.id] = initialData?.radiologyRates?.[item.id] ?? item.defaultRate;
    });
    return rates;
  });

  // Group procedures by specialty
  const proceduresBySpecialty = useMemo(() => {
    const groups: { specialty: string; items: typeof GIC_PACKAGE_PROCEDURES }[] = [];
    GIC_PACKAGE_PROCEDURES.forEach((p) => {
      let group = groups.find((g) => g.specialty === p.specialty);
      if (!group) {
        group = { specialty: p.specialty, items: [] };
        groups.push(group);
      }
      group.items.push(p);
    });
    return groups;
  }, []);

  // Collapsible states: keep main headers visible, everything else collapsed by default
  const [expandedSpecialties, setExpandedSpecialties] = useState<Record<string, boolean>>({});
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    levelTypes: false,
    packageSurgeries: true,
    surgeryCharges: false,
    roomAndIcu: false,
    investigationsAndRadiology: false,
  });
  const [expandedSubgroups, setExpandedSubgroups] = useState<Record<string, boolean>>({
    roomVisit: false,
    icu: false,
    investigations: false,
    radiology: false,
  });

  const toggleSpecialty = (specialty: string) => {
    setExpandedSpecialties((prev) => ({ ...prev, [specialty]: !prev[specialty] }));
  };

  const allSpecialtiesExpanded =
    proceduresBySpecialty.length > 0 &&
    proceduresBySpecialty.every((g) => expandedSpecialties[g.specialty]);

  const toggleAllSpecialties = () => {
    const next = !allSpecialtiesExpanded;
    const updated: Record<string, boolean> = {};
    proceduresBySpecialty.forEach((g) => {
      updated[g.specialty] = next;
    });
    setExpandedSpecialties(updated);
  };

  const toggleSection = (key: string) => {
    setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleSubgroup = (key: string) => {
    setExpandedSubgroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handlePackageRateChange = (id: string, value: string) => {
    if (isLocked) return;
    const num = parseFloat(value) || 0;
    setPackageRates((prev) => ({ ...prev, [id]: num }));
  };

  const handleSurgeryRateChange = (key: string, value: string) => {
    if (isLocked) return;
    const num = parseFloat(value) || 0;
    setSurgeryRates((prev) => ({ ...prev, [key]: num }));
  };

  const calculateGradeTotal = (grade: number, particularCount: number) => {
    let total = 0;
    for (let i = 0; i < particularCount; i++) {
      total += surgeryRates[`g${grade}_p${i}`] || 0;
    }
    return total;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext({
      packageRates,
      surgeryRates,
      roomVisitRates,
      icuRates,
      investigationRates,
      radiologyRates,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Proposed Tariffs Notice Box */}
      <div className="p-5 bg-[#F8FAFC] border border-[#CBD5E1] rounded-2xl">
        <h3 className="text-base font-semibold text-gray-900 mb-2.5">
          Enter your hospital’s proposed tariffs (in INR ₹) for tariff negotiation
        </h3>
        <ul className="text-sm text-gray-600 space-y-1.5 list-disc list-inside">
          <li>Do not leave any cell blank; enter 0 if a procedure is not applicable.</li>
          <li>Check all inclusions and exclusions carefully before entering rates.</li>
        </ul>
        <ContextualHelpLink
          slug="india-gic-proposed-rates-and-packages"
          label="How L1–L4 inclusions, package rates & room tiers work"
        />
      </div>

      {/* Level Types Table (Collapsible) */}
      <div className="border border-gray-200 rounded-xl shadow-xs bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection("levelTypes")}
          className="w-full flex items-center justify-between px-4 py-3 bg-[#1F4E79] text-white text-xs font-semibold hover:bg-[#193F63] transition-colors"
        >
          <span>Level Types Reference (L1 – L4)</span>
          <ChevronDown
            className={`w-4 h-4 transition-transform duration-200 ${
              expandedSections.levelTypes ? "rotate-180" : ""
            }`}
          />
        </button>
        {expandedSections.levelTypes && (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50 text-gray-700 border-b border-gray-200">
                  <th className="px-4 py-2 text-left font-semibold w-24">Level Types</th>
                  <th className="px-4 py-2 text-left font-semibold">Categories</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr>
                  <td className="px-4 py-2.5 font-bold text-gray-900">L1</td>
                  <td className="px-4 py-2.5 text-gray-700 leading-relaxed">
                    Doctor's fee, OT charges, Anasthetic Charges, Drugs, Investigations, Professional
                    charges, Room rents, Nursing &amp; administrative charges, Medicines and Consumables
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold text-gray-900">L2</td>
                  <td className="px-4 py-2.5 text-gray-700 leading-relaxed">
                    IOL, Pacemaker, Ortho prosthesis, Stents, Staplers, Catheters, Balloons, Guidewires
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold text-gray-900">L3</td>
                  <td className="px-4 py-2.5 text-gray-700 leading-relaxed">
                    Assays, high end hormonal studies, SPECT, A scans, etc.
                  </td>
                </tr>
                <tr>
                  <td className="px-4 py-2.5 font-bold text-gray-900">L4</td>
                  <td className="px-4 py-2.5 text-gray-700 leading-relaxed">
                    Laproscopy/abdominal/vaginal/laser, etc
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 6A. Package Rates Table */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <button
            type="button"
            onClick={() => toggleSection("packageSurgeries")}
            className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-[#1976D2] transition-colors"
          >
            <ChevronDown
              className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${
                expandedSections.packageSurgeries ? "rotate-0" : "-rotate-90"
              }`}
            />
            <span>Package Surgeries</span>
            <span className="text-xs font-normal text-gray-500">
              ({proceduresBySpecialty.length} specialties)
            </span>
          </button>
          {expandedSections.packageSurgeries && (
            <button
              type="button"
              onClick={toggleAllSpecialties}
              className="text-xs font-semibold text-[#1976D2] hover:text-[#1565C0] px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100/70 border border-blue-200 transition-colors"
            >
              {allSpecialtiesExpanded ? "Collapse All Specialties" : "Expand All Specialties"}
            </button>
          )}
        </div>

        {expandedSections.packageSurgeries && (
          <div className="overflow-x-auto border border-gray-200 rounded-xl shadow-xs">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#1F4E79] text-white">
                  <th className="px-3.5 py-3 text-left font-semibold min-w-[220px]">Procedure Name</th>
                  <th className="px-3 py-3 text-left font-semibold w-24">Inclusions</th>
                  <th className="px-3 py-3 text-left font-semibold w-20">Exclusions</th>
                  <th className="px-3 py-3 text-left font-semibold w-40">
                    Hospital proposed package
                    <br />
                    <span className="text-[10px] font-normal opacity-90">for single AC room (INR)</span>
                  </th>
                  <th className="px-3 py-3 text-center font-semibold w-32">
                    Twin Sharing (INR)
                    <br />
                    <span className="text-[10px] font-normal opacity-90">85% of single AC room</span>
                  </th>
                  <th className="px-3 py-3 text-center font-semibold w-32">
                    General Ward (INR)
                    <br />
                    <span className="text-[10px] font-normal opacity-90">70% of single AC room</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {proceduresBySpecialty.map((group) => {
                  const isOpen = !!expandedSpecialties[group.specialty];
                  const enteredCount = group.items.filter((p) => (packageRates[p.id] || 0) > 0).length;

                  return (
                    <React.Fragment key={group.specialty}>
                      <tr
                        onClick={() => toggleSpecialty(group.specialty)}
                        className="bg-blue-50/70 hover:bg-blue-100/60 border-y border-blue-100 cursor-pointer select-none transition-colors"
                      >
                        <td colSpan={6} className="px-4 py-2.5">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2 font-bold text-[#1976D2] uppercase tracking-wide">
                              {isOpen ? (
                                <ChevronDown className="w-4 h-4 shrink-0" />
                              ) : (
                                <ChevronRight className="w-4 h-4 shrink-0" />
                              )}
                              <span>{group.specialty}</span>
                            </div>
                            <div className="flex items-center gap-2 text-[11px] font-medium text-gray-600">
                              <span>{group.items.length} procedures</span>
                              {enteredCount > 0 && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-semibold">
                                  {enteredCount} priced
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                      {isOpen &&
                        group.items.map((proc) => {
                          const rate = packageRates[proc.id] || 0;
                          const twinRate = rate > 0 ? (rate * 0.85).toFixed(2) : "-";
                          const generalRate = rate > 0 ? (rate * 0.7).toFixed(2) : "-";

                          return (
                            <tr key={proc.id} className="hover:bg-gray-50/80 transition-colors">
                              <td className="px-3.5 py-2 font-medium text-gray-800">{proc.name}</td>
                              <td className="px-3 py-2 text-gray-600 font-mono text-[11px]">{proc.inclusions}</td>
                              <td className="px-3 py-2 text-gray-600 font-mono text-[11px]">{proc.exclusions}</td>
                              <td className="px-3 py-2">
                                <div className="flex items-center gap-1">
                                  <span className="text-gray-500 font-semibold">₹</span>
                                  <input
                                    type="number"
                                    min="0"
                                    disabled={isLocked}
                                    value={rate}
                                    onChange={(e) => handlePackageRateChange(proc.id, e.target.value)}
                                    className="w-28 px-2 py-1 border border-gray-300 rounded-lg text-right font-medium text-gray-900 focus:ring-1 focus:ring-[#2196F3] outline-none disabled:bg-gray-100"
                                  />
                                </div>
                              </td>
                              <td className="px-3 py-2 text-center text-gray-600 font-medium">
                                {twinRate === "-" ? "-" : `₹${twinRate}`}
                              </td>
                              <td className="px-3 py-2 text-center text-gray-600 font-medium">
                                {generalRate === "-" ? "-" : `₹${generalRate}`}
                              </td>
                            </tr>
                          );
                        })}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 6B. Surgery Charges (other than Package surgeries) */}
      <div className="border border-gray-200 rounded-xl shadow-xs bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection("surgeryCharges")}
          className="w-full flex items-center justify-between px-4 py-3 bg-gray-50/80 hover:bg-gray-100/80 transition-colors text-left"
        >
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Surgery Charges (other than Package surgeries)
            </h3>
            <p className="text-xs text-gray-500">
              Suggested benchmark rate (single AC) per grade ({GIC_SURGERY_GRADES.length} grades)
            </p>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${
              expandedSections.surgeryCharges ? "rotate-180" : ""
            }`}
          />
        </button>

        {expandedSections.surgeryCharges && (
          <div className="overflow-x-auto border-t border-gray-200">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#1F4E79] text-white">
                  <th className="px-4 py-2.5 text-left font-semibold w-28">Levels</th>
                  <th className="px-4 py-2.5 text-left font-semibold">Particulars</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-64">
                    Suggested Benchmark rate for single AC (INR)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                {GIC_SURGERY_GRADES.map((grade) => {
                  const total = calculateGradeTotal(grade.grade, grade.particulars.length);

                  return (
                    <React.Fragment key={grade.grade}>
                      {grade.particulars.map((part, pIdx) => {
                        const key = `g${grade.grade}_p${pIdx}`;
                        const val = surgeryRates[key] ?? 0;

                        return (
                          <tr key={key} className="hover:bg-gray-50/80">
                            {pIdx === 0 && (
                              <td
                                rowSpan={grade.particulars.length + 1}
                                className="px-4 py-3 font-bold text-gray-900 bg-[#EEF2F7] align-middle border-r border-gray-200"
                              >
                                {grade.label}
                              </td>
                            )}
                            <td className="px-4 py-2 text-gray-700">{part.particular}</td>
                            <td className="px-4 py-2">
                              <div className="flex items-center gap-1.5">
                                <span className="text-gray-500 font-semibold">₹</span>
                                <input
                                  type="number"
                                  min="0"
                                  disabled={isLocked}
                                  value={val}
                                  onChange={(e) => handleSurgeryRateChange(key, e.target.value)}
                                  className="w-32 px-2.5 py-1 border border-gray-300 rounded-lg text-right font-medium text-gray-900 focus:ring-1 focus:ring-[#2196F3] outline-none disabled:bg-gray-100"
                                />
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      <tr className="bg-gray-50/80 font-bold border-b-2 border-gray-200">
                        <td className="px-4 py-2.5 text-gray-900 font-semibold">Total</td>
                        <td className="px-4 py-2.5 text-emerald-700 font-bold">
                          ₹{total.toFixed(2)}
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 6C. Room & Visit Charges (Non-ICU) and ICU Charges */}
      <div className="border border-gray-200 rounded-xl shadow-xs bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection("roomAndIcu")}
          className="w-full flex items-center justify-between px-4 py-3 bg-gray-50/80 hover:bg-gray-100/80 transition-colors text-left"
        >
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Room, Visit &amp; ICU Charges
            </h3>
            <p className="text-xs text-gray-500">
              Non-ICU room/visit charges ({GIC_ROOM_VISIT_CHARGES.length}) &amp; ICU charges ({GIC_ICU_CHARGES.length})
            </p>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${
              expandedSections.roomAndIcu ? "rotate-180" : ""
            }`}
          />
        </button>

        {expandedSections.roomAndIcu && (
          <div className="overflow-x-auto border-t border-gray-200">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#1F4E79] text-white">
                  <th className="px-4 py-2.5 text-left font-semibold">Particulars</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-64">Charges (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 bg-white">
                <tr
                  onClick={() => toggleSubgroup("roomVisit")}
                  className="bg-blue-50/70 hover:bg-blue-100/60 border-y border-blue-100 cursor-pointer select-none"
                >
                  <td colSpan={2} className="px-4 py-2 font-bold text-[#1976D2] uppercase tracking-wide">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        {expandedSubgroups.roomVisit ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                        ROOM &amp; VISIT CHARGES (NON-ICU)
                      </span>
                      <span className="text-[11px] font-medium text-gray-600 normal-case">
                        {GIC_ROOM_VISIT_CHARGES.length} items
                      </span>
                    </div>
                  </td>
                </tr>
                {expandedSubgroups.roomVisit &&
                  GIC_ROOM_VISIT_CHARGES.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 text-gray-800 font-medium">{item.name}</td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-gray-500 font-semibold">₹</span>
                          <input
                            type="number"
                            min="0"
                            disabled={isLocked}
                            value={roomVisitRates[item.id] ?? 0}
                            onChange={(e) =>
                              setRoomVisitRates((prev) => ({
                                ...prev,
                                [item.id]: parseFloat(e.target.value) || 0,
                              }))
                            }
                            className="w-32 px-2.5 py-1 border border-gray-300 rounded-lg text-right font-medium text-gray-900 focus:ring-1 focus:ring-[#2196F3] outline-none disabled:bg-gray-100"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}

                <tr
                  onClick={() => toggleSubgroup("icu")}
                  className="bg-blue-50/70 hover:bg-blue-100/60 border-y border-blue-100 cursor-pointer select-none"
                >
                  <td colSpan={2} className="px-4 py-2 font-bold text-[#1976D2] uppercase tracking-wide">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        {expandedSubgroups.icu ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                        ICU CHARGES
                      </span>
                      <span className="text-[11px] font-medium text-gray-600 normal-case">
                        {GIC_ICU_CHARGES.length} items
                      </span>
                    </div>
                  </td>
                </tr>
                {expandedSubgroups.icu &&
                  GIC_ICU_CHARGES.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 text-gray-800 font-medium">{item.name}</td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-gray-500 font-semibold">₹</span>
                          <input
                            type="number"
                            min="0"
                            disabled={isLocked}
                            value={icuRates[item.id] ?? 0}
                            onChange={(e) =>
                              setIcuRates((prev) => ({
                                ...prev,
                                [item.id]: parseFloat(e.target.value) || 0,
                              }))
                            }
                            className="w-32 px-2.5 py-1 border border-gray-300 rounded-lg text-right font-medium text-gray-900 focus:ring-1 focus:ring-[#2196F3] outline-none disabled:bg-gray-100"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* 6D. Investigations (66) and Radiology (4) */}
      <div className="border border-gray-200 rounded-xl shadow-xs bg-white overflow-hidden">
        <button
          type="button"
          onClick={() => toggleSection("investigationsAndRadiology")}
          className="w-full flex items-center justify-between px-4 py-3 bg-gray-50/80 hover:bg-gray-100/80 transition-colors text-left"
        >
          <div>
            <h3 className="text-sm font-semibold text-gray-900">
              Investigation &amp; Radiology Charges
            </h3>
            <p className="text-xs text-gray-500">
              Investigation charges to be the same irrespective of occupancy ({GIC_INVESTIGATION_CHARGES.length + GIC_RADIOLOGY_CHARGES.length} tests)
            </p>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-gray-500 shrink-0 transition-transform duration-200 ${
              expandedSections.investigationsAndRadiology ? "rotate-180" : ""
            }`}
          />
        </button>

        {expandedSections.investigationsAndRadiology && (
          <div className="overflow-x-auto border-t border-gray-200">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-[#1F4E79] text-white">
                  <th className="px-4 py-2.5 text-left font-semibold">Test Name</th>
                  <th className="px-4 py-2.5 text-left font-semibold w-64">Charges (INR)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                <tr
                  onClick={() => toggleSubgroup("investigations")}
                  className="bg-blue-50/70 hover:bg-blue-100/60 border-y border-blue-100 cursor-pointer select-none"
                >
                  <td colSpan={2} className="px-4 py-2 font-bold text-[#1976D2] uppercase tracking-wide">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        {expandedSubgroups.investigations ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                        INVESTIGATIONS ({GIC_INVESTIGATION_CHARGES.length})
                      </span>
                      <span className="text-[11px] font-medium text-gray-600 normal-case">
                        {GIC_INVESTIGATION_CHARGES.length} tests
                      </span>
                    </div>
                  </td>
                </tr>
                {expandedSubgroups.investigations &&
                  GIC_INVESTIGATION_CHARGES.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 text-gray-800">{item.name}</td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-gray-500 font-semibold">₹</span>
                          <input
                            type="number"
                            min="0"
                            disabled={isLocked}
                            value={investigationRates[item.id] ?? 0}
                            onChange={(e) =>
                              setInvestigationRates((prev) => ({
                                ...prev,
                                [item.id]: parseFloat(e.target.value) || 0,
                              }))
                            }
                            className="w-32 px-2.5 py-1 border border-gray-300 rounded-lg text-right font-medium text-gray-900 focus:ring-1 focus:ring-[#2196F3] outline-none disabled:bg-gray-100"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}

                <tr
                  onClick={() => toggleSubgroup("radiology")}
                  className="bg-blue-50/70 hover:bg-blue-100/60 border-y border-blue-100 cursor-pointer select-none"
                >
                  <td colSpan={2} className="px-4 py-2 font-bold text-[#1976D2] uppercase tracking-wide">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        {expandedSubgroups.radiology ? (
                          <ChevronDown className="w-4 h-4" />
                        ) : (
                          <ChevronRight className="w-4 h-4" />
                        )}
                        RADIOLOGY ({GIC_RADIOLOGY_CHARGES.length})
                      </span>
                      <span className="text-[11px] font-medium text-gray-600 normal-case">
                        {GIC_RADIOLOGY_CHARGES.length} tests
                      </span>
                    </div>
                  </td>
                </tr>
                {expandedSubgroups.radiology &&
                  GIC_RADIOLOGY_CHARGES.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 text-gray-800 font-medium">{item.name}</td>
                      <td className="px-4 py-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-gray-500 font-semibold">₹</span>
                          <input
                            type="number"
                            min="0"
                            disabled={isLocked}
                            value={radiologyRates[item.id] ?? 0}
                            onChange={(e) =>
                              setRadiologyRates((prev) => ({
                                ...prev,
                                [item.id]: parseFloat(e.target.value) || 0,
                              }))
                            }
                            className="w-32 px-2.5 py-1 border border-gray-300 rounded-lg text-right font-medium text-gray-900 focus:ring-1 focus:ring-[#2196F3] outline-none disabled:bg-gray-100"
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <IndiaFormButtons onBack={onBack} isFirstStep={isFirstStep} submitText="Save and Continue" />
    </form>
  );
}
