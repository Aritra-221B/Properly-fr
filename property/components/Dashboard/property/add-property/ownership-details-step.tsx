"use client"

import { useState } from "react"
import { ChevronDown, Plus, Trash2 } from "lucide-react"
import {
  type PropertyFormData,
  ownershipTypes,
  ownerOptions,
  trustOptions,
  companyTrusteeOptions,
} from "@/lib/add-property-data"

interface OwnershipDetailsStepProps {
  formData: PropertyFormData
  setFormData: (data: PropertyFormData) => void
}

export function OwnershipDetailsStep({ formData, setFormData }: OwnershipDetailsStepProps) {
  const [isOwnershipTypeOpen, setIsOwnershipTypeOpen] = useState(false)

  const addOwner = () => {
    setFormData({
      ...formData,
      owners: [...formData.owners, { name: "", ownership: "" }],
    })
  }

  const removeOwner = (index: number) => {
    if (formData.owners.length > 2) {
      const newOwners = formData.owners.filter((_, i) => i !== index)
      setFormData({ ...formData, owners: newOwners })
    }
  }

  const updateOwner = (index: number, field: "name" | "ownership", value: string) => {
    const newOwners = [...formData.owners]
    newOwners[index][field] = value
    setFormData({ ...formData, owners: newOwners })
  }

  const addTrust = () => {
    setFormData({
      ...formData,
      trusts: [...formData.trusts, { trustName: "", companyTrustee: "", ownership: "" }],
    })
  }

  const removeTrust = (index: number) => {
    if (formData.trusts.length > 2) {
      const newTrusts = formData.trusts.filter((_, i) => i !== index)
      setFormData({ ...formData, trusts: newTrusts })
    }
  }

  const updateTrust = (index: number, field: "trustName" | "companyTrustee" | "ownership", value: string) => {
    const newTrusts = [...formData.trusts]
    newTrusts[index][field] = value
    setFormData({ ...formData, trusts: newTrusts })
  }

  const renderOwnershipFields = () => {
    switch (formData.ownershipType) {
      case "Individual":
        return (
          <div className="bg-blue-50/50 rounded-lg p-4 sm:p-5 lg:p-6">
            <div>
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                Owner Name<span className="text-red-500">*</span>
              </label>
              <SelectInput
                options={ownerOptions}
                value={formData.owners[0]?.name || ""}
                onChange={(value) => updateOwner(0, "name", value)}
                placeholder="Select or type owner name and press Enter"
              />
            </div>
          </div>
        )

      case "Joint - Spouse":
        return (
          <div className="bg-blue-50/50 rounded-lg p-4 sm:p-5 lg:p-6 space-y-4">
            {formData.owners.slice(0, 2).map((owner, index) => (
              <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                    Name<span className="text-red-500">*</span>
                  </label>
                  <SelectInput
                    options={ownerOptions}
                    value={owner.name}
                    onChange={(value) => updateOwner(index, "name", value)}
                    placeholder="Select or type owner name and press Enter"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                    Ownership<span className="text-red-500">*</span>
                  </label>
                  <div className="flex">
                    <input
                      type="text"
                      value={owner.ownership}
                      onChange={(e) => updateOwner(index, "ownership", e.target.value)}
                      className="flex-1 px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-l-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="px-3 py-2 sm:py-2.5 bg-gray-100 border border-l-0 border-gray-200 rounded-r-lg text-xs sm:text-sm text-gray-500">
                      %
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )

      case "Joint - Other":
        return (
          <div className="bg-blue-50/50 rounded-lg p-4 sm:p-5 lg:p-6 space-y-4">
            {formData.owners.map((owner, index) => (
              <div key={index} className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-end">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                    Name<span className="text-red-500">*</span>
                  </label>
                  <SelectInput
                    options={ownerOptions}
                    value={owner.name}
                    onChange={(value) => updateOwner(index, "name", value)}
                    placeholder="Select or type partner name and press Enter"
                  />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                      Ownership<span className="text-red-500">*</span>
                    </label>
                    <div className="flex">
                      <input
                        type="text"
                        placeholder="Enter percentage"
                        value={owner.ownership}
                        onChange={(e) => updateOwner(index, "ownership", e.target.value)}
                        className="flex-1 px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-l-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="px-3 py-2 sm:py-2.5 bg-gray-100 border border-l-0 border-gray-200 rounded-r-lg text-xs sm:text-sm text-gray-500">
                        %
                      </span>
                    </div>
                  </div>
                  {index >= 2 && (
                    <button
                      type="button"
                      onClick={() => removeOwner(index)}
                      className="p-2 sm:p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors self-end"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addOwner}
              className="flex items-center gap-1.5 text-blue-600 text-xs sm:text-sm font-medium hover:text-blue-700"
            >
              <Plus className="w-4 h-4" />
              Add Partner
            </button>
          </div>
        )

      case "Family Trust":
        return (
          <div className="bg-blue-50/50 rounded-lg p-4 sm:p-5 lg:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                  Trust Name<span className="text-red-500">*</span>
                </label>
                <SelectInput
                  options={trustOptions}
                  value={formData.trustName}
                  onChange={(value) => setFormData({ ...formData, trustName: value })}
                  placeholder="Select or type trust name and press Enter"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                  Company Trustee<span className="text-red-500">*</span>
                </label>
                <SelectInput
                  options={companyTrusteeOptions}
                  value={formData.companyTrustee}
                  onChange={(value) => setFormData({ ...formData, companyTrustee: value })}
                  placeholder="Select or type company trustee and press Enter"
                />
              </div>
            </div>
          </div>
        )

      case "Trust - Partnership":
        return (
          <div className="bg-blue-50/50 rounded-lg p-4 sm:p-5 lg:p-6 space-y-4">
            {formData.trusts.map((trust, index) => (
              <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 items-end">
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                    Trust Name<span className="text-red-500">*</span>
                  </label>
                  <SelectInput
                    options={trustOptions}
                    value={trust.trustName}
                    onChange={(value) => updateTrust(index, "trustName", value)}
                    placeholder="Select or type trust name and press Enter"
                  />
                </div>
                <div>
                  <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                    Company Trustee<span className="text-red-500">*</span>
                  </label>
                  <SelectInput
                    options={companyTrusteeOptions}
                    value={trust.companyTrustee}
                    onChange={(value) => updateTrust(index, "companyTrustee", value)}
                    placeholder="Select or type company trustee and press Enter"
                  />
                </div>
                <div className="flex gap-2">
                  <div className="flex-1">
                    <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                      Ownership<span className="text-red-500">*</span>
                    </label>
                    <div className="flex">
                      <input
                        type="text"
                        placeholder="Enter %"
                        value={trust.ownership}
                        onChange={(e) => updateTrust(index, "ownership", e.target.value)}
                        className="flex-1 px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-l-lg bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      <span className="px-3 py-2 sm:py-2.5 bg-gray-100 border border-l-0 border-gray-200 rounded-r-lg text-xs sm:text-sm text-gray-500">
                        %
                      </span>
                    </div>
                  </div>
                  {index >= 2 && (
                    <button
                      type="button"
                      onClick={() => removeTrust(index)}
                      className="p-2 sm:p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors self-end"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={addTrust}
              className="flex items-center gap-1.5 text-blue-600 text-xs sm:text-sm font-medium hover:text-blue-700 border border-blue-600 px-3 py-1.5 rounded-full"
            >
              <Plus className="w-4 h-4" />
              Add Trust
            </button>
          </div>
        )

      case "SMSF":
        return (
          <div className="bg-blue-50/50 rounded-lg p-4 sm:p-5 lg:p-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                  Trust Name<span className="text-red-500">*</span>
                </label>
                <SelectInput
                  options={trustOptions}
                  value={formData.trustName}
                  onChange={(value) => setFormData({ ...formData, trustName: value })}
                  placeholder="Select or type trust name and press Enter"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                  Company Trustee<span className="text-red-500">*</span>
                </label>
                <SelectInput
                  options={companyTrusteeOptions}
                  value={formData.companyTrustee}
                  onChange={(value) => setFormData({ ...formData, companyTrustee: value })}
                  placeholder="Select or type company trustee and press Enter"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                  Property Bare Trust<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter Property Bare Trust"
                  value={formData.propertyBareTrust}
                  onChange={(e) => setFormData({ ...formData, propertyBareTrust: e.target.value })}
                  className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                  Property Bare Trustee<span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Enter Property Bare trustee"
                  value={formData.propertyBareTrustee}
                  onChange={(e) => setFormData({ ...formData, propertyBareTrustee: e.target.value })}
                  className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      {/* Ownership Type Dropdown */}
      <div className="relative">
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
          Ownership Type<span className="text-red-500">*</span>
        </label>
        <button
          type="button"
          onClick={() => setIsOwnershipTypeOpen(!isOwnershipTypeOpen)}
          className="w-full sm:w-72 lg:w-80 flex items-center justify-between px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white hover:border-gray-300"
        >
          <span className={formData.ownershipType ? "text-gray-900" : "text-gray-400"}>
            {formData.ownershipType || "Select ownership type"}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-gray-400 transition-transform ${isOwnershipTypeOpen ? "rotate-180" : ""}`}
          />
        </button>
        {isOwnershipTypeOpen && (
          <div className="absolute z-20 w-full sm:w-72 lg:w-80 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
            {ownershipTypes.slice(1).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => {
                  setFormData({ ...formData, ownershipType: type })
                  setIsOwnershipTypeOpen(false)
                }}
                className={`w-full px-3 py-2 text-left text-xs sm:text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                  formData.ownershipType === type ? "text-blue-600 bg-blue-50" : "text-gray-700"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Dynamic Ownership Fields */}
      {renderOwnershipFields()}
    </div>
  )
}

// Reusable Select Input Component
function SelectInput({
  options,
  value,
  onChange,
  placeholder,
}: {
  options: string[]
  value: string
  onChange: (value: string) => void
  placeholder: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white hover:border-gray-300"
      >
        <span className={value ? "text-gray-900" : "text-gray-400"}>{value || placeholder}</span>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`} />
      </button>
      {isOpen && (
        <div className="absolute z-30 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
          {options.slice(1).map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => {
                onChange(option)
                setIsOpen(false)
              }}
              className={`w-full px-3 py-2 text-left text-xs sm:text-sm hover:bg-gray-50 ${
                value === option ? "text-blue-600 bg-blue-50" : "text-gray-700"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
