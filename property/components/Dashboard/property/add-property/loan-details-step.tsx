"use client"

import { useState } from "react"
import { ChevronDown, Plus, Upload } from "lucide-react"
import { type PropertyFormData, bankOptions } from "@/lib/add-property-data"

interface LoanDetailsStepProps {
  formData: PropertyFormData
  setFormData: (data: PropertyFormData) => void
}

export function LoanDetailsStep({ formData, setFormData }: LoanDetailsStepProps) {
  const [showInfo, setShowInfo] = useState(false)

  const addBank = () => {
    setFormData({
      ...formData,
      banks: [
        ...formData.banks,
        {
          bankName: "",
          bsbNumber: "",
          loanAccountNumber: "",
          loanAllocation: "",
          allocateByDateRange: false,
          allocations: [{ allocation: "", fromDate: "", toDate: "" }],
          document: null,
        },
      ],
    })
  }

  const updateBank = (index: number, field: string, value: string | boolean | File | null) => {
    const newBanks = [...formData.banks]
    ;(newBanks[index] as Record<string, unknown>)[field] = value
    setFormData({ ...formData, banks: newBanks })
  }

  const addAllocation = (bankIndex: number) => {
    const newBanks = [...formData.banks]
    newBanks[bankIndex].allocations.push({ allocation: "", fromDate: "", toDate: "" })
    setFormData({ ...formData, banks: newBanks })
  }

  const updateAllocation = (bankIndex: number, allocationIndex: number, field: string, value: string) => {
    const newBanks = [...formData.banks]
    ;(newBanks[bankIndex].allocations[allocationIndex] as Record<string, string>)[field] = value
    setFormData({ ...formData, banks: newBanks })
  }

  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      {formData.banks.map((bank, bankIndex) => (
        <div key={bankIndex} className="bg-blue-50/50 rounded-lg p-4 sm:p-5 lg:p-6 space-y-4">
          <h3 className="text-sm sm:text-base font-medium text-gray-900">Bank {bankIndex + 1}</h3>

          {/* Bank Name and BSB */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">Bank Name</label>
              <BankSelect value={bank.bankName} onChange={(value) => updateBank(bankIndex, "bankName", value)} />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">BSB Number</label>
              <input
                type="text"
                placeholder="BSB Number"
                value={bank.bsbNumber}
                onChange={(e) => updateBank(bankIndex, "bsbNumber", e.target.value)}
                className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Loan Account and Allocation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">Loan Account Number</label>
              <input
                type="text"
                placeholder="Loan Account Number"
                value={bank.loanAccountNumber}
                onChange={(e) => updateBank(bankIndex, "loanAccountNumber", e.target.value)}
                className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                Loan Allocation %{" "}
                <button
                  type="button"
                  onClick={() => setShowInfo(!showInfo)}
                  className="text-blue-600 hover:text-blue-700"
                >
                  Info
                </button>
              </label>
              <input
                type="text"
                placeholder="Allocation %"
                value={bank.loanAllocation}
                onChange={(e) => updateBank(bankIndex, "loanAllocation", e.target.value)}
                className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Info Box */}
          {showInfo && (
            <div className="bg-white rounded-lg p-3 sm:p-4 border border-gray-200 text-xs sm:text-sm text-gray-600 space-y-2">
              <h4 className="font-semibold text-gray-900">Loan Allocation %</h4>
              <p>We will explain this section with below example:</p>
              <p>
                <strong>Scenario 1:</strong> If you use the full loan amount (100%) to buy a property, the &quot;Loan
                Allocation&quot; is 100%.
              </p>
              <p>
                <strong>Scenario 2:</strong> If you use only part of the loan, calculate the percentage used. For
                example, if the loan is $100,000 and you use $65,000 for the property, the Loan Allocation is 65%.
              </p>
            </div>
          )}

          {/* Allocate by Date Range Checkbox */}
          <div>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={bank.allocateByDateRange}
                onChange={(e) => updateBank(bankIndex, "allocateByDateRange", e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <span className="text-xs sm:text-sm text-gray-700">
                Allocate loan usage by percentage and date range <span className="text-blue-600">Info</span>
              </span>
            </label>
          </div>

          {/* Date Range Allocations */}
          {bank.allocateByDateRange && (
            <div className="space-y-3">
              <p className="text-[10px] sm:text-xs text-gray-500">* If loan is on-going then keep To Date blank</p>
              {bank.allocations.map((allocation, allocIndex) => (
                <div key={allocIndex} className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                      Allocation % <span className="text-blue-600">Info</span>
                      <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Allocation %"
                      value={allocation.allocation}
                      onChange={(e) => updateAllocation(bankIndex, allocIndex, "allocation", e.target.value)}
                      className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                      From Date<span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={allocation.fromDate}
                        onChange={(e) => updateAllocation(bankIndex, allocIndex, "fromDate", e.target.value)}
                        className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                      To Date<span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={allocation.toDate}
                        onChange={(e) => updateAllocation(bankIndex, allocIndex, "toDate", e.target.value)}
                        className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button
                type="button"
                onClick={() => addAllocation(bankIndex)}
                className="flex items-center gap-1.5 text-blue-600 text-xs sm:text-sm font-medium hover:text-blue-700"
              >
                <Plus className="w-4 h-4" />
                Add Interest
              </button>
            </div>
          )}

          {/* Document Upload */}
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
              Loan Document (Optional){" "}
              <span className="font-normal text-gray-500">Upload supporting documents (PDF, JPG, PNG - max 20MB)</span>
            </label>
            <div className="border-2 border-dashed border-gray-200 rounded-lg p-4 sm:p-6 text-center bg-white hover:border-blue-300 transition-colors cursor-pointer">
              <Upload className="w-6 h-6 sm:w-8 sm:h-8 mx-auto text-gray-400 mb-2" />
              <p className="text-xs sm:text-sm text-gray-500">Upload Document</p>
            </div>
          </div>
        </div>
      ))}

      {/* Add More Bank Button */}
      <button
        type="button"
        onClick={addBank}
        className="flex items-center gap-1.5 text-blue-600 text-xs sm:text-sm font-medium hover:text-blue-700"
      >
        <Plus className="w-4 h-4" />
        Add More Bank
      </button>
    </div>
  )
}

// Bank Select Component
function BankSelect({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white hover:border-gray-300"
      >
        <span className={value ? "text-gray-900" : "text-gray-400"}>{value || "Select Bank"}</span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {bankOptions.slice(1).map((bank) => (
            <button
              key={bank}
              type="button"
              onClick={() => {
                onChange(bank)
                setIsOpen(false)
              }}
              className={`w-full px-3 py-2 text-left text-xs sm:text-sm hover:bg-gray-50 ${
                value === bank ? "text-blue-600 bg-blue-50" : "text-gray-700"
              }`}
            >
              {bank}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
