"use client"

import { useState } from "react"
import { Search, ChevronDown, Plus } from "lucide-react"
import { PropertyCard } from "./property-card"
import { properties, propertyTypes, propertyStatuses } from "@/lib/property-data"
import { AddPropertyModal } from "./add-property/add-property-modal"

export default function Property() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedType, setSelectedType] = useState("All Types")
  const [selectedStatus, setSelectedStatus] = useState("All Status")
  const [isTypeOpen, setIsTypeOpen] = useState(false)
  const [isStatusOpen, setIsStatusOpen] = useState(false)
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false)

  const filteredProperties = properties.filter((property) => {
    const matchesSearch =
      property.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.address.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = selectedType === "All Types" || property.type === selectedType
    const matchesStatus = selectedStatus === "All Status" || property.status === selectedStatus
    return matchesSearch && matchesType && matchesStatus
  })

  return (
    <div className="p-3 sm:p-4 lg:p-6 xl:p-8 min-h-full bg-gray-50">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:gap-4 lg:flex-row lg:items-center lg:justify-between mb-4 sm:mb-5 lg:mb-6">
        <div>
          <h1 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-semibold text-gray-900">Your Property</h1>
          <p className="text-[10px] sm:text-xs lg:text-sm text-gray-500 mt-0.5 sm:mt-1">
            Hey! All of your properties are listed here
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          {/* Search */}
          <div className="relative flex-1 sm:flex-initial">
            <input
              type="text"
              placeholder="Search Property"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full sm:w-48 lg:w-56 xl:w-64 pl-3 pr-10 py-2 sm:py-2.5 text-xs sm:text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button className="absolute right-1 top-1/2 -translate-y-1/2 p-1.5 sm:p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              <Search className="w-3 h-3 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Add Property Button */}
          <button
            onClick={() => setIsAddPropertyOpen(true)}
            className="flex items-center justify-center gap-1.5 px-3 sm:px-4 py-2 sm:py-2.5 bg-blue-600 text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            <span>Add Property</span>
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4 sm:mb-5 lg:mb-6">
        {/* Property Type Filter */}
        <div className="relative">
          <button
            onClick={() => {
              setIsTypeOpen(!isTypeOpen)
              setIsStatusOpen(false)
            }}
            className="w-full sm:w-44 lg:w-48 flex items-center justify-between px-3 py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-gray-600 hover:border-gray-300 transition-colors"
          >
            <span>{selectedType === "All Types" ? "Property Type" : selectedType}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isTypeOpen ? "rotate-180" : ""}`} />
          </button>
          {isTypeOpen && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
              {propertyTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => {
                    setSelectedType(type)
                    setIsTypeOpen(false)
                  }}
                  className={`w-full px-3 py-2 text-left text-xs sm:text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                    selectedType === type ? "text-blue-600 bg-blue-50" : "text-gray-700"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Status Filter */}
        <div className="relative">
          <button
            onClick={() => {
              setIsStatusOpen(!isStatusOpen)
              setIsTypeOpen(false)
            }}
            className="w-full sm:w-44 lg:w-48 flex items-center justify-between px-3 py-2 sm:py-2.5 bg-white border border-gray-200 rounded-lg text-xs sm:text-sm text-gray-600 hover:border-gray-300 transition-colors"
          >
            <span>{selectedStatus === "All Status" ? "Status" : selectedStatus}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${isStatusOpen ? "rotate-180" : ""}`} />
          </button>
          {isStatusOpen && (
            <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg">
              {propertyStatuses.map((status) => (
                <button
                  key={status}
                  onClick={() => {
                    setSelectedStatus(status)
                    setIsStatusOpen(false)
                  }}
                  className={`w-full px-3 py-2 text-left text-xs sm:text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                    selectedStatus === status ? "text-blue-600 bg-blue-50" : "text-gray-700"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Property List */}
      <div className="space-y-3 sm:space-y-4">
        {filteredProperties.length > 0 ? (
          filteredProperties.map((property) => <PropertyCard key={property.id} property={property} />)
        ) : (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <p className="text-sm text-gray-500">No properties found matching your criteria.</p>
          </div>
        )}
      </div>

      <AddPropertyModal isOpen={isAddPropertyOpen} onClose={() => setIsAddPropertyOpen(false)} />
    </div>
  )
}
