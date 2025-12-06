"use client"

import { ChevronDown } from "lucide-react"
import type { PropertyFormData } from "@/lib/add-property-data"
import { australianStates, propertyTypeOptions } from "@/lib/add-property-data"
import { useState } from "react"

interface PropertyDetailsStepProps {
  formData: PropertyFormData
  setFormData: (data: PropertyFormData) => void
}

export function PropertyDetailsStep({ formData, setFormData }: PropertyDetailsStepProps) {
  const [isStateOpen, setIsStateOpen] = useState(false)
  const [isTypeOpen, setIsTypeOpen] = useState(false)

  return (
    <div className="space-y-4 sm:space-y-5 lg:space-y-6">
      {/* Location Type Toggle */}
      <div className="flex items-center gap-4 sm:gap-6">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="locationType"
            checked={formData.locationType === "choose"}
            onChange={() => setFormData({ ...formData, locationType: "choose" })}
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span className="text-xs sm:text-sm text-gray-700">Choose Location</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="radio"
            name="locationType"
            checked={formData.locationType === "manual"}
            onChange={() => setFormData({ ...formData, locationType: "manual" })}
            className="w-4 h-4 text-blue-600 border-gray-300 focus:ring-blue-500"
          />
          <span className="text-xs sm:text-sm text-blue-600 font-medium">Enter Manually</span>
        </label>
      </div>

      {/* Address Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {/* Street No */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
            Street No<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter street no"
            value={formData.streetNo}
            onChange={(e) => setFormData({ ...formData, streetNo: e.target.value })}
            className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
          />
        </div>

        {/* Street Name */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
            Street Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter Street Name"
            value={formData.streetName}
            onChange={(e) => setFormData({ ...formData, streetName: e.target.value })}
            className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
          />
        </div>

        {/* Suburb */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
            Suburb<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter Suburb"
            value={formData.suburb}
            onChange={(e) => setFormData({ ...formData, suburb: e.target.value })}
            className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
          />
        </div>
      </div>

      {/* State and Post Code */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {/* State */}
        <div className="relative">
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
            State<span className="text-red-500">*</span>
          </label>
          <button
            type="button"
            onClick={() => {
              setIsStateOpen(!isStateOpen)
              setIsTypeOpen(false)
            }}
            className="w-full flex items-center justify-between px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-white hover:border-gray-300"
          >
            <span className={formData.state ? "text-gray-900" : "text-gray-400"}>
              {formData.state || "Select State"}
            </span>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isStateOpen ? "rotate-180" : ""}`} />
          </button>
          {isStateOpen && (
            <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
              {australianStates.slice(1).map((state) => (
                <button
                  key={state}
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, state })
                    setIsStateOpen(false)
                  }}
                  className={`w-full px-3 py-2 text-left text-xs sm:text-sm hover:bg-gray-50 ${
                    formData.state === state ? "text-blue-600 bg-blue-50" : "text-gray-700"
                  }`}
                >
                  {state}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Post Code */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
            Post Code<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Enter Post Code"
            value={formData.postCode}
            onChange={(e) => setFormData({ ...formData, postCode: e.target.value })}
            className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
          />
        </div>
      </div>

      {/* Market Value and Property Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        {/* Estimated Market Value */}
        <div>
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
            Estimated Market Value<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            placeholder="Estimated Market Value"
            value={formData.estimatedMarketValue}
            onChange={(e) => setFormData({ ...formData, estimatedMarketValue: e.target.value })}
            className="w-full px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-gray-50"
          />
        </div>

        {/* Property Type */}
        <div className="relative">
          <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
            Property Type<span className="text-red-500">*</span>
          </label>
          <button
            type="button"
            onClick={() => {
              setIsTypeOpen(!isTypeOpen)
              setIsStateOpen(false)
            }}
            className="w-full flex items-center justify-between px-3 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg bg-gray-50 hover:border-gray-300"
          >
            <span className={formData.propertyType ? "text-gray-900" : "text-gray-400"}>
              {formData.propertyType || "Property Type"}
            </span>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isTypeOpen ? "rotate-180" : ""}`} />
          </button>
          {isTypeOpen && (
            <div className="absolute z-20 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
              {propertyTypeOptions.slice(1).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => {
                    setFormData({ ...formData, propertyType: type })
                    setIsTypeOpen(false)
                  }}
                  className={`w-full px-3 py-2 text-left text-xs sm:text-sm hover:bg-gray-50 ${
                    formData.propertyType === type ? "text-blue-600 bg-blue-50" : "text-gray-700"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Depreciation Schedule */}
      <div>
        <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-2">
          Depreciation Schedule Available?
        </label>
        <div className="flex gap-0 w-fit">
          <button
            type="button"
            onClick={() => setFormData({ ...formData, depreciationSchedule: true })}
            className={`px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-l-full border transition-colors ${
              formData.depreciationSchedule
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
            }`}
          >
            Yes
          </button>
          <button
            type="button"
            onClick={() => setFormData({ ...formData, depreciationSchedule: false })}
            className={`px-4 sm:px-6 py-1.5 sm:py-2 text-xs sm:text-sm font-medium rounded-r-full border-t border-r border-b transition-colors ${
              !formData.depreciationSchedule
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
            }`}
          >
            No
          </button>
        </div>
      </div>
    </div>
  )
}
