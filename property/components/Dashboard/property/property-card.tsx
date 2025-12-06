"use client"

import { Home, Pencil, Share2 } from "lucide-react"
import Link from "next/link"
import type { Property } from "@/lib/property-data"

interface PropertyCardProps {
  property: Property
}

export function PropertyCard({ property }: PropertyCardProps) {
  const formatCurrency = (value: number) => {
    if (value < 0) {
      return `-$${Math.abs(value).toLocaleString()}`
    }
    return `$${value.toLocaleString()}`
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 sm:p-4 lg:p-5 xl:p-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-2 sm:gap-3">
          <div className="w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0">
            <Home className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
              <Link href={`/dashboard/property/${property.id}`} className="text-sm sm:text-base lg:text-lg font-semibold text-gray-900 underline cursor-pointer hover:text-blue-600 truncate">
                {property.name}
              </Link>
              <span className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 bg-gray-100 text-gray-600 rounded">
                {property.type}
              </span>
              <span
                className={`text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded ${property.status === "Subscribed" ? "bg-orange-50 text-orange-500" : "bg-gray-100 text-gray-500"
                  }`}
              >
                {property.status}
              </span>
            </div>
            <p className="text-[10px] sm:text-xs lg:text-sm text-gray-500 mt-0.5">{property.address}</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5 self-end sm:self-start">
          <button className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 border border-gray-200 rounded-lg text-[10px] sm:text-xs lg:text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            <Pencil className="w-3 h-3 sm:w-3.5 sm:h-3.5 lg:w-4 lg:h-4" />
            <span className="hidden sm:inline">Edit Property</span>
            <span className="sm:hidden">Edit</span>
          </button>
          <button className="flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 bg-blue-600 text-white rounded-lg text-[10px] sm:text-xs lg:text-sm font-medium hover:bg-blue-700 transition-colors">
            <span>+ Add Loan</span>
          </button>
          <button className="relative p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 transition-colors">
            <Share2 className="w-4 h-4 sm:w-5 sm:h-5" />
            <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 sm:w-4 sm:h-4 bg-red-500 text-white text-[8px] sm:text-[10px] rounded-full flex items-center justify-center">
              2
            </span>
          </button>
        </div>
      </div>

      {/* Financial Details */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6 mt-4 sm:mt-5 lg:mt-6 pt-4 border-t border-gray-100">
        <div>
          <p className="text-[10px] sm:text-xs text-gray-500">Net Income</p>
          <p
            className={`text-xs sm:text-sm lg:text-base font-semibold mt-0.5 ${property.netIncome < 0 ? "text-red-500" : "text-gray-900"
              }`}
          >
            {formatCurrency(property.netIncome)}
          </p>
        </div>
        <div>
          <p className="text-[10px] sm:text-xs text-gray-500">Market Value</p>
          <p className="text-xs sm:text-sm lg:text-base font-semibold mt-0.5 text-gray-900">
            {formatCurrency(property.marketValue)}
          </p>
        </div>
        <div>
          <p className="text-[10px] sm:text-xs text-gray-500">Loan</p>
          <p className="text-xs sm:text-sm lg:text-base font-semibold mt-0.5 text-gray-900">
            {formatCurrency(property.loan)}
          </p>
        </div>
        <div>
          <p className="text-[10px] sm:text-xs text-gray-500">LVR</p>
          <p className="text-xs sm:text-sm lg:text-base font-semibold mt-0.5 text-gray-900">{property.lvr}%</p>
        </div>
        <div className="col-span-2 sm:col-span-1">
          <p className="text-[10px] sm:text-xs text-gray-500">Ownership</p>
          <p className="text-xs sm:text-sm lg:text-base font-semibold mt-0.5 text-gray-900">{property.ownership}</p>
        </div>
      </div>

      {/* Active Loans */}
      {property.activeLoans.length > 0 && (
        <div className="mt-4 sm:mt-5 lg:mt-6">
          <h4 className="text-xs sm:text-sm font-medium text-blue-600 mb-2 sm:mb-3">
            Active Loans ({property.activeLoans.length})
          </h4>
          <div className="space-y-2">
            {property.activeLoans.map((loan) => (
              <div
                key={loan.id}
                className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 p-2 sm:p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
                  <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[8px] sm:text-[10px] font-bold">ANZ</span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs sm:text-sm font-medium text-gray-900">{loan.bankName}</p>
                    <p className="text-[10px] sm:text-xs text-gray-500 truncate">
                      Account Number: {loan.accountNumber}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-end sm:self-center">
                  <span className="text-[10px] sm:text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded font-medium">
                    {loan.status}
                  </span>
                  <button className="p-1 text-gray-400 hover:text-gray-600 transition-colors">
                    <Pencil className="w-3 h-3 sm:w-4 sm:h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
