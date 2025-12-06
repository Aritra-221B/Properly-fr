"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  Upload,
  Eye,
  Edit,
  ChevronDown,
  Filter,
  X
} from "lucide-react";

import { documents, documentTypes } from "../../../lib/data";

const DocumentPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [propertyFilter, setPropertyFilter] = useState("all");
  const [documentTypeFilter, setDocumentTypeFilter] = useState("all");
  const [showPropertyDropdown, setShowPropertyDropdown] = useState(false);
  const [showDocTypeDropdown, setShowDocTypeDropdown] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const propertyRef = useRef<HTMLDivElement>(null);
  const docTypeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (propertyRef.current && !propertyRef.current.contains(event.target as Node)) {
        setShowPropertyDropdown(false);
      }
      if (docTypeRef.current && !docTypeRef.current.contains(event.target as Node)) {
        setShowDocTypeDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);



  const properties = Array.from(new Set(documents.map((doc) => doc.property)));

  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      const matchesSearch =
        doc.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.document.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesProperty = propertyFilter === "all" || doc.property === propertyFilter;
      const matchesDocType = documentTypeFilter === "all" || doc.type === documentTypeFilter;

      return matchesSearch && matchesProperty && matchesDocType;
    });
  }, [searchTerm, propertyFilter, documentTypeFilter]);

  const handleReset = () => {
    setSearchTerm("");
    setPropertyFilter("all");
    setDocumentTypeFilter("all");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div
        className="
          p-3 
          sm:p-4 
          md:p-6 
          max-w-full 
          sm:max-w-[580px] 
          md:max-w-[820px] 
          lg:max-w-[1100px] 
          xl:max-w-[1280px] 
        "
      >
        {/* Header */}
        <div className="mb-2 sm:mb-4">
          <h1 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900 mb-1">
            Documents
          </h1>
          <p className="text-xs sm:text-sm text-gray-600">List of all the documents</p>
        </div>

        {/* Mobile Filter Toggle */}
        <div className="lg:hidden mb-3">
          <button
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm w-full justify-center hover:bg-gray-100"
          >
            <Filter size={16} />
            {showMobileFilters ? "Hide Filters" : "Show Filters"}
          </button>
        </div>

        {/* Filters Container */}
        <div
          className={`bg-white rounded-lg shadow-sm border border-gray-200 p-3 sm:p-4 mb-4 
          ${showMobileFilters ? "block" : "hidden"} lg:block`}
        >
          <div className="flex flex-col lg:flex-row gap-3 sm:gap-4">

            {/* Filter Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 flex-1">

              {/* Property Filter */}
              <div ref={propertyRef} className="relative w-full sm:w-auto">
                <button
                  onClick={() => {
                    setShowPropertyDropdown(!showPropertyDropdown);
                    setShowDocTypeDropdown(false);
                  }}
                  className="flex items-center justify-between w-full sm:min-w-[200px] px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  <span className="truncate">{propertyFilter === "all" ? "By Property" : propertyFilter}</span>
                  <ChevronDown size={16} className={`${showPropertyDropdown ? "rotate-180" : ""} transition`} />
                </button>

                {showPropertyDropdown && (
                  <div className="absolute top-full left-0 right-0 bg-white border mt-1 shadow-md rounded-lg z-20 max-h-64 overflow-y-auto sm:w-64">
                    <button
                      onClick={() => {
                        setPropertyFilter("all");
                        setShowPropertyDropdown(false);
                      }}
                      className="px-4 py-2 text-sm w-full text-left hover:bg-gray-100"
                    >
                      All Properties
                    </button>

                    {properties.map((property) => (
                      <button
                        key={property}
                        onClick={() => {
                          setPropertyFilter(property);
                          setShowPropertyDropdown(false);
                        }}
                        className="px-4 py-2 text-sm w-full text-left hover:bg-gray-100"
                      >
                        {property}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Document Type Filter */}
              <div ref={docTypeRef} className="relative w-full sm:w-auto">
                <button
                  onClick={() => {
                    setShowDocTypeDropdown(!showDocTypeDropdown);
                    setShowPropertyDropdown(false);
                  }}
                  className="flex items-center justify-between w-full sm:min-w-[200px] px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  <span className="truncate">
                    {documentTypeFilter === "all" ? "By Document Type" : documentTypeFilter}
                  </span>
                  <ChevronDown size={16} className={`${showDocTypeDropdown ? "rotate-180" : ""} transition`} />
                </button>

                {showDocTypeDropdown && (
                  <div className="absolute top-full left-0 right-0 bg-white border mt-1 shadow-md rounded-lg z-20 max-h-64 overflow-y-auto sm:w-64">
                    <button
                      onClick={() => {
                        setDocumentTypeFilter("all");
                        setShowDocTypeDropdown(false);
                      }}
                      className="px-4 py-2 text-sm w-full text-left hover:bg-gray-100"
                    >
                      All Document Types
                    </button>

                    {documentTypes.map((type) => (
                      <button
                        key={type}
                        onClick={() => {
                          setDocumentTypeFilter(type);
                          setShowDocTypeDropdown(false);
                        }}
                        className="px-4 py-2 text-sm w-full text-left hover:bg-gray-100"
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Reset Button */}
              <button
                onClick={handleReset}
                className="px-4 py-2 bg-yellow-400 rounded-lg text-sm hover:bg-yellow-500"
              >
                Reset
              </button>
            </div>

            {/* Search Input + Upload */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative w-full sm:w-auto">
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 w-full sm:w-64 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                />
                <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
              </div>

              <button className="flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                <Upload size={16} />
                <span className="hidden sm:inline">Upload Document</span>
                <span className="sm:hidden">Upload</span>
              </button>
            </div>
          </div>
        </div>

        {/* Active Filters Block */}
        {(propertyFilter !== "all" || documentTypeFilter !== "all" || searchTerm) && (
          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold text-blue-900 uppercase">Active Filters</p>
              <button
                onClick={handleReset}
                className="text-xs font-medium text-blue-700 hover:text-blue-900"
              >
                Clear All
              </button>
            </div>

            <div className="flex flex-wrap gap-2">

              {searchTerm && (
                <span className="flex items-center gap-2 px-3 py-1.5 bg-white border border-blue-300 rounded-lg text-xs shadow-sm">
                  <Search size={14} />
                  {searchTerm}
                  <button onClick={() => setSearchTerm("")}>
                    <X size={14} />
                  </button>
                </span>
              )}

              {propertyFilter !== "all" && (
                <span className="flex items-center gap-2 px-3 py-1.5 bg-white border border-green-300 rounded-lg text-xs shadow-sm">
                  Property: {propertyFilter}
                  <button onClick={() => setPropertyFilter("all")}>
                    <X size={14} />
                  </button>
                </span>
              )}

              {documentTypeFilter !== "all" && (
                <span className="flex items-center gap-2 px-3 py-1.5 bg-white border border-purple-300 rounded-lg text-xs shadow-sm">
                  Type: {documentTypeFilter}
                  <button onClick={() => setDocumentTypeFilter("all")}>
                    <X size={14} />
                  </button>
                </span>
              )}

              <span className="text-xs text-blue-700 font-medium ml-auto">
                {filteredDocuments.length} result(s)
              </span>
            </div>
          </div>
        )}

        {/* DESKTOP TABLE (1024px+) */}
        <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-blue-50 border-b">
                  <th className="px-6 py-3 text-left text-xs font-semibold">Property</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold">Document</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold">Type</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDocuments.map((doc) => (
                  <tr key={doc.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm">{doc.property}</td>
                    <td className="px-6 py-4 text-sm">{doc.document}</td>
                    <td className="px-6 py-4 text-sm">{doc.documentDate}</td>
                    <td className="px-6 py-4 text-sm">{doc.type}</td>
                    <td className="px-6 py-4 text-sm">
                      <div className="flex items-center gap-2">
                        <button className="p-1.5 hover:bg-gray-100 rounded">
                          <Eye size={18} />
                        </button>
                        <button className="p-1.5 hover:bg-gray-100 rounded text-blue-600">
                          <Edit size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredDocuments.length === 0 && (
            <div className="text-center py-8 text-gray-500">No documents found.</div>
          )}
        </div>

        {/* MOBILE CARDS (320px - 1023px) */}
        <div className="md:hidden space-y-3">
          {filteredDocuments.map((doc) => (
            <div
              key={doc.id}
              className="bg-white rounded-lg border shadow-sm p-4 hover:shadow-md transition"
            >
              <div className="space-y-2">
                <div>
                  <p className="text-xs text-gray-500">Property</p>
                  <p className="text-sm font-medium">{doc.property}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Document</p>
                  <p className="text-sm">{doc.document}</p>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="text-sm">{doc.documentDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Type</p>
                    <p className="text-sm">{doc.type}</p>
                  </div>
                </div>

                <div className="flex gap-2 pt-2 border-t">
                  <button className="flex-1 py-2 bg-gray-100 rounded-lg flex justify-center items-center gap-1 text-sm">
                    <Eye size={16} /> View
                  </button>
                  <button className="flex-1 py-2 bg-blue-50 rounded-lg flex justify-center items-center gap-1 text-sm text-blue-600">
                    <Edit size={16} /> Edit
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredDocuments.length === 0 && (
            <div className="text-center py-6 bg-white rounded-lg border text-gray-500">
              No documents found.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DocumentPage;