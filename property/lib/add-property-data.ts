export const australianStates = ["Select State", "NSW", "VIC", "QLD", "WA", "SA", "TAS", "ACT", "NT"]

export const propertyTypeOptions = ["Property Type", "Residential", "Commercial", "Industrial", "Land", "Rural"]

export const ownershipTypes = [
  "Select ownership type",
  "Individual",
  "Joint - Spouse",
  "Joint - Other",
  "Family Trust",
  "Trust - Partnership",
  "SMSF",
]

export const bankOptions = [
  "Select Bank",
  "ANZ",
  "Commonwealth Bank",
  "NAB",
  "Westpac",
  "Macquarie Bank",
  "ING",
  "Bank of Queensland",
  "Bendigo Bank",
  "Suncorp",
]

export const ownerOptions = [
  "Select or type owner name and press Enter",
  "John Smith",
  "Jane Smith",
  "Michael Johnson",
  "Sarah Williams",
]

export const trustOptions = [
  "Select or type trust name and press Enter",
  "Smith Family Trust",
  "Johnson Investment Trust",
  "Williams Property Trust",
]

export const companyTrusteeOptions = [
  "Select or type company trustee and press Enter",
  "Smith Holdings Pty Ltd",
  "Johnson Investments Pty Ltd",
  "Property Management Co",
]

export interface PropertyFormData {
  // Step 1: Property Details
  locationType: "choose" | "manual"
  streetNo: string
  streetName: string
  suburb: string
  state: string
  postCode: string
  estimatedMarketValue: string
  propertyType: string
  depreciationSchedule: boolean

  // Step 2: Ownership Details
  ownershipType: string
  owners: Array<{
    name: string
    ownership: string
  }>
  trustName: string
  companyTrustee: string
  propertyBareTrust: string
  propertyBareTrustee: string
  trusts: Array<{
    trustName: string
    companyTrustee: string
    ownership: string
  }>

  // Step 3: Loan Details
  banks: Array<{
    bankName: string
    bsbNumber: string
    loanAccountNumber: string
    loanAllocation: string
    allocateByDateRange: boolean
    allocations: Array<{
      allocation: string
      fromDate: string
      toDate: string
    }>
    document: File | null
  }>
}

export const initialFormData: PropertyFormData = {
  locationType: "manual",
  streetNo: "",
  streetName: "",
  suburb: "",
  state: "",
  postCode: "",
  estimatedMarketValue: "",
  propertyType: "",
  depreciationSchedule: false,

  ownershipType: "",
  owners: [
    { name: "", ownership: "50" },
    { name: "", ownership: "50" },
  ],
  trustName: "",
  companyTrustee: "",
  propertyBareTrust: "",
  propertyBareTrustee: "",
  trusts: [
    { trustName: "", companyTrustee: "", ownership: "50" },
    { trustName: "", companyTrustee: "", ownership: "50" },
  ],

  banks: [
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
}
