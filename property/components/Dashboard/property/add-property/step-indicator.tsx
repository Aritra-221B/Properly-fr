"use client"

import { Check } from "lucide-react"

interface StepIndicatorProps {
  currentStep: number
  steps: string[]
}

export function StepIndicator({ currentStep, steps }: StepIndicatorProps) {
  return (
    <div className="flex w-full">
      {steps.map((step, index) => {
        const stepNumber = index + 1
        const isCompleted = currentStep > stepNumber
        const isActive = currentStep === stepNumber

        return (
          <div
            key={step}
            className={`flex-1 flex items-center justify-center gap-1.5 sm:gap-2 py-2.5 sm:py-3 lg:py-4 text-[10px] sm:text-xs lg:text-sm font-medium transition-colors ${
              isActive
                ? "bg-blue-600 text-white"
                : isCompleted
                  ? "bg-blue-100 text-blue-600"
                  : "bg-gray-100 text-gray-500"
            } ${index === 0 ? "rounded-l-lg" : ""} ${index === steps.length - 1 ? "rounded-r-lg" : ""}`}
          >
            {isCompleted ? <Check className="w-3 h-3 sm:w-4 sm:h-4" /> : <span>{stepNumber}.</span>}
            <span className="hidden sm:inline">{step}</span>
            <span className="sm:hidden">{step.split(" ")[0]}</span>
          </div>
        )
      })}
    </div>
  )
}
