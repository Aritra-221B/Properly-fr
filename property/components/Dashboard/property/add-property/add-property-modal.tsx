"use client"

import { useState } from "react"
import { X, ChevronLeft } from "lucide-react"
import { StepIndicator } from "./step-indicator"
import { PropertyDetailsStep } from "./property-details-step"
import { OwnershipDetailsStep } from "./ownership-details-step"
import { LoanDetailsStep } from "./loan-details-step"
import { type PropertyFormData, initialFormData } from "@/lib/add-property-data"

interface AddPropertyModalProps {
  isOpen: boolean
  onClose: () => void
}

const steps = ["Property Details", "Ownership Details", "Loan Details"]

export function AddPropertyModal({ isOpen, onClose }: AddPropertyModalProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<PropertyFormData>(initialFormData)

  if (!isOpen) return null

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1)
    } else {
      // Submit form
      console.log("Form submitted:", formData)
      handleClose()
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    } else {
      handleClose()
    }
  }

  const handleClose = () => {
    setCurrentStep(1)
    setFormData(initialFormData)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50" onClick={handleClose} />

      {/* Modal */}
      <div className="relative min-h-screen flex items-start justify-center p-2 sm:p-4 lg:p-6">
        <div className="relative w-full max-w-4xl bg-white rounded-lg shadow-xl my-4 sm:my-8">
          {/* Header */}
          <div className="flex items-center gap-3 p-3 sm:p-4 lg:p-6 border-b border-gray-100">
            <button onClick={handleBack} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
              <ChevronLeft className="w-5 h-5 text-gray-500" />
            </button>
            <div className="flex-1">
              <h2 className="text-base sm:text-lg lg:text-xl font-semibold text-gray-900">Add Property</h2>
              <p className="text-[10px] sm:text-xs lg:text-sm text-gray-500">
                Add ownership info to keep your records clear and compliant. It only takes a moment!
              </p>
            </div>
            <button onClick={handleClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors sm:hidden">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>

          {/* Step Indicator */}
          <div className="px-3 sm:px-4 lg:px-6 pt-4 sm:pt-5 lg:pt-6">
            <StepIndicator currentStep={currentStep} steps={steps} />
          </div>

          {/* Form Content */}
          <div className="p-3 sm:p-4 lg:p-6 min-h-[300px] sm:min-h-[350px] lg:min-h-[400px]">
            {currentStep === 1 && <PropertyDetailsStep formData={formData} setFormData={setFormData} />}
            {currentStep === 2 && <OwnershipDetailsStep formData={formData} setFormData={setFormData} />}
            {currentStep === 3 && <LoanDetailsStep formData={formData} setFormData={setFormData} />}
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-2 sm:gap-3 p-3 sm:p-4 lg:p-6 border-t border-gray-100">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors"
              >
                Back
              </button>
            )}
            <button
              onClick={handleNext}
              className="px-4 sm:px-6 py-2 sm:py-2.5 text-xs sm:text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-700 transition-colors"
            >
              {currentStep === 3 ? "Submit" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
