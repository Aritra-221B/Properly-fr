export interface ActiveLoan {
  id: string
  bankName: string
  bankLogo: string
  accountNumber: string
  status: "Active" | "Inactive"
}

export interface Property {
  id: string
  name: string
  address: string
  type: "Residential" | "Commercial" | "Industrial"
  status: "Subscribed" | "Unsubscribed"
  netIncome: number
  marketValue: number
  loan: number
  lvr: number
  ownership: string
  activeLoans: ActiveLoan[]
}

export const properties: Property[] = [
  {
    id: "1",
    name: "53 (LOT 307) Salvatore",
    address: "Gordonvale, QLD 4865",
    type: "Residential",
    status: "Subscribed",
    netIncome: 0,
    marketValue: 1300000,
    loan: 220000,
    lvr: 17,
    ownership: "Family Trust",
    activeLoans: [
      {
        id: "loan1",
        bankName: "ANZ",
        bankLogo: "/generic-bank-logo.png",
        accountNumber: "XXXXXX-XXXXX9094",
        status: "Active",
      },
    ],
  },
  {
    id: "2",
    name: "9 Sicilian Avenue",
    address: "Gordonvale, QLD 4865",
    type: "Residential",
    status: "Subscribed",
    netIncome: -6471,
    marketValue: 1300000,
    loan: 558000,
    lvr: 43,
    ownership: "Family Trust",
    activeLoans: [
      {
        id: "loan2",
        bankName: "ANZ",
        bankLogo: "/generic-bank-logo.png",
        accountNumber: "XXXXXX-XXXXX8821",
        status: "Active",
      },
    ],
  },
  {
    id: "3",
    name: "1/35 Hurley Street",
    address: "Gordonvale, QLD 4865",
    type: "Residential",
    status: "Subscribed",
    netIncome: 12500,
    marketValue: 850000,
    loan: 320000,
    lvr: 38,
    ownership: "Individual",
    activeLoans: [
      {
        id: "loan3",
        bankName: "CBA",
        bankLogo: "/cba-bank-logo.jpg",
        accountNumber: "XXXXXX-XXXXX7712",
        status: "Active",
      },
    ],
  },
  {
    id: "4",
    name: "31 Bimbadeen Circuit",
    address: "Gordonvale, QLD 4865",
    type: "Commercial",
    status: "Unsubscribed",
    netIncome: 45000,
    marketValue: 2100000,
    loan: 890000,
    lvr: 42,
    ownership: "Company",
    activeLoans: [],
  },
]

export const propertyTypes = ["All Types", "Residential", "Commercial", "Industrial"]
export const propertyStatuses = ["All Status", "Subscribed", "Unsubscribed"]
