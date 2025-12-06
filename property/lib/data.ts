export interface StatCard {
    id: string
    title: string
    value: string
    icon: string
    trend?: "up" | "down"
  }
  
  export interface LoanInfo {
    currentBalance: string
    repayment: string
    overallInterest: string
    fixedInterest: string
    variableInterest: string
    availableRedraw: string
  }
  
  export interface PropertyAddress {
    address: string
  }
  
  export interface PendingTask {
    id: string
    icon: string
    title: string
    description: string
    properties: PropertyAddress[]
    moreCount?: number
    actionLabel: string
    actionType: "connect" | "email"
  }
  
  export interface Transaction {
    id: string
    icon: string
    title: string
    property: string
    date: string
    amount: string
    type: "positive" | "negative"
  }
  
  export interface ExpenseRow {
    id: string
    propertyName: string
    landTax: { fy2425: number | null; fy2324: number | null }
    councilRates: { fy2425: number | null; fy2324: number | null }
    waterRates: { fy2425: number | null; fy2324: number | null }
    repairMaintenance: { fy2425: number | null; fy2324: number | null }
    insurance: { fy2425: number | null; fy2324: number | null }
  }
  
  export const userName = "Anuj Jain"
  
  export const statCards: StatCard[] = [
    {
      id: "1",
      title: "Net Income (YTD)",
      value: "-$51,402",
      icon: "trending-down",
      trend: "down",
    },
    {
      id: "2",
      title: "Net Income (Last FY)",
      value: "-$119,545",
      icon: "trending-down",
      trend: "down",
    },
    {
      id: "3",
      title: "Est. Market Value",
      value: "$10,563,000",
      icon: "home",
    },
    {
      id: "4",
      title: "Net Equity",
      value: "$5,027,290",
      icon: "dollar",
    },
  ]
  
  export const loanInfo: LoanInfo = {
    currentBalance: "$5,535,710",
    repayment: "$2,488,856",
    overallInterest: "5.93%",
    fixedInterest: "0.00%",
    variableInterest: "5.93%",
    availableRedraw: "$0",
  }
  
  export const pendingTasks: PendingTask[] = [
    {
      id: "1",
      icon: "building",
      title: "Connect Bank",
      description: "Connect Loan Account for automatic updates of interest and other charges.",
      properties: [
        { address: "1/35 Hurley Street" },
        { address: "29 Bimbadean Circuit" },
        { address: "31 Bimbadean Circuit" },
        { address: "85 Pioneer Drive" },
        { address: "2/35 Hurley Street" },
      ],
      moreCount: 1,
      actionLabel: "Connect",
      actionType: "connect",
    },
    {
      id: "2",
      icon: "mail",
      title: "Rent Summary",
      description: "Advise your property manager to email monthly Rental Summary to Unique ID",
      properties: [
        { address: "85 Pioneer Drive" },
        { address: "39 Sicilian Avenue" },
        { address: "9 Sicilian Avenue" },
        { address: "53 (LOT 307) Salvatore" },
      ],
      actionLabel: "Email Now",
      actionType: "email",
    },
  ]
  
  export const recentTransactions: Transaction[] = [
    {
      id: "1",
      icon: "interest",
      title: "Interest on loans",
      property: "31 Bimbadean Circuit",
      date: "17-11-2025",
      amount: "$0.01",
      type: "positive",
    },
    {
      id: "2",
      icon: "rent",
      title: "Management fees",
      property: "29 Bimbadean Circuit",
      date: "17-11-2025",
      amount: "$72.80",
      type: "negative",
    },
    {
      id: "3",
      icon: "rent",
      title: "Council rates",
      property: "29 Bimbadean Circuit",
      date: "17-11-2025",
      amount: "$504.97",
      type: "negative",
    },
  ]
  
  export const expensesData: ExpenseRow[] = [
    {
      id: "1",
      propertyName: "1/35 Hurley Street",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 3694.82, fy2324: 5480.18 },
      waterRates: { fy2425: 3445.96, fy2324: 0 },
      repairMaintenance: { fy2425: 120, fy2324: 0 },
      insurance: { fy2425: 2110.03, fy2324: 2221.44 },
    },
    {
      id: "2",
      propertyName: "1/3 Sugar Maple Place",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 9354.91, fy2324: 2693.34 },
      waterRates: { fy2425: 0, fy2324: 221 },
      repairMaintenance: { fy2425: 0, fy2324: 0 },
      insurance: { fy2425: 0, fy2324: 560.54 },
    },
    {
      id: "3",
      propertyName: "31 Bimbadean Circuit",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 3911.03, fy2324: 3204.8 },
      waterRates: { fy2425: 0, fy2324: 0 },
      repairMaintenance: { fy2425: 88, fy2324: 0 },
      insurance: { fy2425: 0, fy2324: 510.22 },
    },
    {
      id: "4",
      propertyName: "2/35 Hurley Street",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 0, fy2324: 0 },
      waterRates: { fy2425: 0, fy2324: 0 },
      repairMaintenance: { fy2425: 283.75, fy2324: 283.75 },
      insurance: { fy2425: 0, fy2324: 0 },
    },
    {
      id: "5",
      propertyName: "2/3 Sugar Maple Place",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 0, fy2324: 1099.38 },
      waterRates: { fy2425: 0, fy2324: 0 },
      repairMaintenance: { fy2425: 0, fy2324: 0 },
      insurance: { fy2425: 0, fy2324: 660.54 },
    },
    {
      id: "6",
      propertyName: "29 Bimbadean Circuit",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 4821.63, fy2324: 2955.31 },
      waterRates: { fy2425: 0, fy2324: 0 },
      repairMaintenance: { fy2425: 164, fy2324: 187 },
      insurance: { fy2425: 0, fy2324: 510.22 },
    },
    {
      id: "7",
      propertyName: "85 Pioneer Drive",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 2370.69, fy2324: 2879.91 },
      waterRates: { fy2425: 0, fy2324: 953.9 },
      repairMaintenance: { fy2425: 6600, fy2324: 2185 },
      insurance: { fy2425: 1148.6, fy2324: 1011.13 },
    },
    {
      id: "8",
      propertyName: "1/33 Amy Street",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 3023.56, fy2324: 1984.24 },
      waterRates: { fy2425: 1145.94, fy2324: 1049.71 },
      repairMaintenance: { fy2425: 0, fy2324: 119 },
      insurance: { fy2425: 0, fy2324: 563.28 },
    },
    {
      id: "9",
      propertyName: "2/33 Amy Street",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 1170.28, fy2324: 660.9 },
      waterRates: { fy2425: 0, fy2324: 595.68 },
      repairMaintenance: { fy2425: 0, fy2324: 0 },
      insurance: { fy2425: 0, fy2324: 563.28 },
    },
    {
      id: "10",
      propertyName: "78 Kapinka Parade",
      landTax: { fy2425: 0, fy2324: 165 },
      councilRates: { fy2425: 1290.95, fy2324: 1347.31 },
      waterRates: { fy2425: 496.65, fy2324: 889.8 },
      repairMaintenance: { fy2425: 0, fy2324: 0 },
      insurance: { fy2425: 0, fy2324: 0 },
    },
    {
      id: "11",
      propertyName: "39 Sicilian Avenue",
      landTax: { fy2425: 0, fy2324: 0 },
      councilRates: { fy2425: 0, fy2324: 0 },
      waterRates: { fy2425: 0, fy2324: 0 },
      repairMaintenance: { fy2425: 0, fy2324: 0 },
      insurance: { fy2425: 0, fy2324: 0 },
    },
  ]
  
  export interface Document {
    id: string;
    property: string;
    document: string;
    documentDate: string;
    type: string;
  }
  
  export const documents: Document[] = [
    {
      id: "1",
      property: "85 Pioneer Drive - Aintree-3336",
      document: "Land tax paid from NAB",
      documentDate: "08-11-2025",
      type: "Others"
    },
    {
      id: "2",
      property: "85 Pioneer Drive - Aintree-3336",
      document: "End Of Year Rental Statement",
      documentDate: "FY 24-25",
      type: "End Of Year Rental Statement"
    },
    {
      id: "3",
      property: "1/35 Hurley Street - Pimpama-4209",
      document: "End Of Year Rental Statement",
      documentDate: "FY 22-23",
      type: "End Of Year Rental Statement"
    },
    // ... and others unchanged
  ];
  
  export const documentTypes = [
    "Others",
    "End Of Year Rental Statement",
    "Depreciation",
    "Purchase Settlement",
    "Sell Settlement",
    "Plans and Permits",
    "Engineering and Construction",
    "Contracts",
    "Certificates and Titles"
  ];