// src/core/constants.ts
var RULES_2026 = {
  taxYear: 2026,
  nextTaxYear: 2027,
  deadlineDisplay: "Monday, February 1, 2027",
  deadlineNote: "Statutory January 31 deadline falls on a Sunday in 2027, shifting the IRS 1099-NEC filing and recipient deadline to Monday, February 1, 2027.",
  fireRetiredNote: "IRS FIRE officially retired at the end of 2026. IRS IRIS is now the sole electronic intake system for information returns (legacy FIRE TCCs do not transfer; new IRIS TCC approval can take up to 45 days).",
  irisMaxRowsPerCsv: 250,
  irisMaxFormsPerBatch: 100,
  tccProcessingDays: 45,
  thresholds: {
    necBox1: 2e3,
    miscBox1Rents: 2e3,
    miscBox2Royalties: 10,
    miscBox3OtherIncome: 2e3,
    miscBox5FishingBoat: 0.01,
    miscBox6Medical: 2e3,
    miscBox8SubstitutePayments: 10,
    miscBox9CropInsurance: 600,
    miscBox10AttorneyGrossProceeds: 600,
    miscBox11FishResale: 600,
    miscBox12Sec409A: 600,
    miscBox15NonqualDeferredComp: 600,
    backupWithholding: 0.01,
    projection2027: 2100
  }
};
var VALID_STATE_CODES = /* @__PURE__ */ new Set([
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "DC",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
  "PR",
  "VI",
  "GU",
  "AS",
  "MP",
  "FM",
  "MH",
  "PW",
  "AA",
  "AE",
  "AP"
]);
var CFSF_PARTICIPATING_STATES = /* @__PURE__ */ new Set([
  "AL",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "DC",
  "GA",
  "HI",
  "ID",
  "IN",
  "KS",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MT",
  "NE",
  "NJ",
  "NM",
  "NC",
  "ND",
  "OH",
  "OK",
  "PA",
  "RI",
  "SC",
  "WI"
]);
var NO_INCOME_TAX_STATES = /* @__PURE__ */ new Set([
  "AK",
  "FL",
  "NV",
  "NH",
  "SD",
  "TN",
  "TX",
  "WA",
  "WY"
]);
var STATE_CONFORMITY_NOTES_2026 = {
  WI: {
    retains600Nec: true,
    retains600MiscRents: true,
    note: "Wisconsin (WI) retained a $600 state reporting threshold for 2026 NEC and rents even though federal moved to $2,000."
  },
  MA: {
    retains600MiscRents: true,
    note: "Massachusetts (MA) generally tracks $2,000 for 1099-NEC, retains $600 for certain 1099-MISC categories (e.g., rents), and requires direct filing via MassTaxConnect."
  },
  OR: {
    note: "Oregon (OR) does not participate in IRS CF/SF \u2014 file directly via Oregon Revenue Online (iWire)."
  },
  PA: {
    note: "Pennsylvania (PA) requires direct myPATH filing if PA state tax was withheld or for PA-source rules."
  },
  VA: {
    note: "Virginia (VA) does not participate in CF/SF; direct filing (with Form VA-6) is required when VA tax is withheld."
  },
  NJ: {
    note: "New Jersey (NJ) tracks $2,000 for 1099-NEC (note separate $1,000 threshold on Form 1099-K)."
  }
};
var STATE_NAME_TO_CODE = {
  ALABAMA: "AL",
  ALASKA: "AK",
  ARIZONA: "AZ",
  ARKANSAS: "AR",
  CALIFORNIA: "CA",
  COLORADO: "CO",
  CONNECTICUT: "CT",
  DELAWARE: "DE",
  "DISTRICT OF COLUMBIA": "DC",
  FLORIDA: "FL",
  GEORGIA: "GA",
  HAWAII: "HI",
  IDAHO: "ID",
  ILLINOIS: "IL",
  INDIANA: "IN",
  IOWA: "IA",
  KANSAS: "KS",
  KENTUCKY: "KY",
  LOUISIANA: "LA",
  MAINE: "ME",
  MARYLAND: "MD",
  MASSACHUSETTS: "MA",
  MICHIGAN: "MI",
  MINNESOTA: "MN",
  MISSISSIPPI: "MS",
  MISSOURI: "MO",
  MONTANA: "MT",
  NEBRASKA: "NE",
  NEVADA: "NV",
  "NEW HAMPSHIRE": "NH",
  "NEW JERSEY": "NJ",
  "NEW MEXICO": "NM",
  "NEW YORK": "NY",
  "NORTH CAROLINA": "NC",
  "NORTH DAKOTA": "ND",
  OHIO: "OH",
  OKLAHOMA: "OK",
  OREGON: "OR",
  PENNSYLVANIA: "PA",
  "RHODE ISLAND": "RI",
  "SOUTH CAROLINA": "SC",
  "SOUTH DAKOTA": "SD",
  TENNESSEE: "TN",
  TEXAS: "TX",
  UTAH: "UT",
  VERMONT: "VT",
  VIRGINIA: "VA",
  WASHINGTON: "WA",
  "WEST VIRGINIA": "WV",
  WISCONSIN: "WI",
  WYOMING: "WY",
  "PUERTO RICO": "PR",
  "VIRGIN ISLANDS": "VI",
  GUAM: "GU",
  "AMERICAN SAMOA": "AS",
  "NORTHERN MARIANA ISLANDS": "MP"
};
var FIELD_DEFINITIONS = [
  { key: "formType", label: "Form Type", irisHeader: "Form Type", kind: "form", required: true, forms: "all" },
  { key: "taxYear", label: "Tax Year", irisHeader: "Tax Year", kind: "year", required: true, forms: "all" },
  { key: "corrected", label: "Corrected Indicator", irisHeader: "Corrected Return Indicator", kind: "yn", forms: "all" },
  { key: "payerTinType", label: "Payer TIN Type", irisHeader: "Payer TIN Type", kind: "tinType", forms: "all" },
  { key: "payerTin", label: "Payer TIN", irisHeader: "Payer TIN", kind: "tin", required: true, forms: "all" },
  { key: "payerName", label: "Payer Name Line 1", irisHeader: "Payer Name Line 1", kind: "text", required: true, forms: "all" },
  { key: "payerName2", label: "Payer Name Line 2", irisHeader: "Payer Name Line 2", kind: "text", forms: "all" },
  { key: "payerAddress", label: "Payer Address", irisHeader: "Payer Address Line 1", kind: "text", forms: "all" },
  { key: "payerCity", label: "Payer City", irisHeader: "Payer City", kind: "text", forms: "all" },
  { key: "payerState", label: "Payer State", irisHeader: "Payer State", kind: "state", forms: "all" },
  { key: "payerZip", label: "Payer ZIP", irisHeader: "Payer ZIP Code", kind: "zip", forms: "all" },
  { key: "payerCountry", label: "Payer Country", irisHeader: "Payer Country", kind: "text", forms: "all" },
  { key: "payerPhone", label: "Payer Phone", irisHeader: "Payer Phone", kind: "text", forms: "all" },
  { key: "recipientTinType", label: "Recipient TIN Type", irisHeader: "Recipient TIN Type", kind: "tinType", forms: "all" },
  { key: "recipientTin", label: "Recipient TIN", irisHeader: "Recipient TIN", kind: "tin", required: true, forms: "all" },
  { key: "recipientName", label: "Recipient Name Line 1", irisHeader: "Recipient Name Line 1", kind: "text", required: true, forms: "all" },
  { key: "recipientName2", label: "Recipient Name Line 2", irisHeader: "Recipient Name Line 2", kind: "text", forms: "all" },
  { key: "recipientAddress", label: "Recipient Address", irisHeader: "Recipient Address Line 1", kind: "text", required: true, forms: "all" },
  { key: "recipientCity", label: "Recipient City", irisHeader: "Recipient City", kind: "text", required: true, forms: "all" },
  { key: "recipientState", label: "Recipient State", irisHeader: "Recipient State", kind: "state", required: true, forms: "all" },
  { key: "recipientZip", label: "Recipient ZIP", irisHeader: "Recipient ZIP Code", kind: "zip", required: true, forms: "all" },
  { key: "recipientCountry", label: "Recipient Country", irisHeader: "Recipient Country", kind: "text", forms: "all" },
  { key: "recipientAccountNumber", label: "Recipient Account #", irisHeader: "Recipient Account Number", kind: "text", forms: "all" },
  { key: "recipientEmail", label: "Recipient Email (W-9 Chase)", irisHeader: "Recipient Email", kind: "text", forms: "all" },
  { key: "secondTinNotice", label: "2nd TIN Notice", irisHeader: "Second TIN Notice", kind: "yn", forms: "all" },
  { key: "fatcaFilingRequirement", label: "FATCA Filing Requirement", irisHeader: "FATCA Filing Requirement", kind: "yn", forms: ["1099-MISC"] },
  // 1099-NEC boxes
  { key: "necBox1", label: "NEC Box 1: Nonemployee Comp", irisHeader: "Box 1 - Nonemployee Compensation", kind: "money", forms: ["1099-NEC"] },
  { key: "necBox2DirectSales", label: "NEC Box 2: Direct Sales >= $5k", irisHeader: "Box 2 - Payer Made Direct Sales", kind: "yn", forms: ["1099-NEC"] },
  { key: "necBox4FedTaxWithheld", label: "NEC Box 4: Fed Tax Withheld", irisHeader: "Box 4 - Federal Income Tax Withheld", kind: "money", forms: ["1099-NEC"] },
  // 1099-MISC boxes
  { key: "miscBox1Rents", label: "MISC Box 1: Rents", irisHeader: "Box 1 - Rents", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox2Royalties", label: "MISC Box 2: Royalties", irisHeader: "Box 2 - Royalties", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox3OtherIncome", label: "MISC Box 3: Other Income", irisHeader: "Box 3 - Other Income", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox4FedTaxWithheld", label: "MISC Box 4: Fed Tax Withheld", irisHeader: "Box 4 - Federal Income Tax Withheld", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox5FishingBoat", label: "MISC Box 5: Fishing Boat Proceeds", irisHeader: "Box 5 - Fishing Boat Proceeds", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox6Medical", label: "MISC Box 6: Medical & Health Care", irisHeader: "Box 6 - Medical and Health Care Payments", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox7DirectSales", label: "MISC Box 7: Direct Sales >= $5k", irisHeader: "Box 7 - Payer Made Direct Sales", kind: "yn", forms: ["1099-MISC"] },
  { key: "miscBox8SubstitutePayments", label: "MISC Box 8: Substitute Payments", irisHeader: "Box 8 - Substitute Payments in Lieu of Dividends or Interest", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox9CropInsurance", label: "MISC Box 9: Crop Insurance", irisHeader: "Box 9 - Crop Insurance Proceeds", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox10AttorneyGrossProceeds", label: "MISC Box 10: Attorney Gross Proceeds", irisHeader: "Box 10 - Gross Proceeds Paid to an Attorney", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox11FishResale", label: "MISC Box 11: Fish Purchased for Resale", irisHeader: "Box 11 - Fish Purchased for Resale", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox12Sec409A", label: "MISC Box 12: Section 409A Deferrals", irisHeader: "Box 12 - Section 409A Deferrals", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox14ExcessGoldenParachute", label: "MISC Box 14: Excess Golden Parachute", irisHeader: "Box 14 - Excess Golden Parachute Payments", kind: "money", forms: ["1099-MISC"] },
  { key: "miscBox15NonqualDeferredComp", label: "MISC Box 15: Nonqualified Deferred Comp", irisHeader: "Box 15 - Nonqualified Deferred Compensation", kind: "money", forms: ["1099-MISC"] },
  // State boxes
  { key: "state1", label: "State 1", irisHeader: "State 1", kind: "state", forms: "all" },
  { key: "state1PayerId", label: "Payer's State 1 No.", irisHeader: "Payer's State No. 1", kind: "text", forms: "all" },
  { key: "state1TaxWithheld", label: "State 1 Tax Withheld", irisHeader: "State Income Tax Withheld 1", kind: "money", forms: "all" },
  { key: "state2", label: "State 2", irisHeader: "State 2", kind: "state", forms: "all" },
  { key: "state2PayerId", label: "Payer's State 2 No.", irisHeader: "Payer's State No. 2", kind: "text", forms: "all" },
  { key: "state2TaxWithheld", label: "State 2 Tax Withheld", irisHeader: "State Income Tax Withheld 2", kind: "money", forms: "all" }
];
var NEC_EXPORT_FIELDS = [
  "formType",
  "taxYear",
  "corrected",
  "payerTinType",
  "payerTin",
  "payerName",
  "payerName2",
  "payerAddress",
  "payerCity",
  "payerState",
  "payerZip",
  "payerCountry",
  "payerPhone",
  "recipientTinType",
  "recipientTin",
  "recipientName",
  "recipientName2",
  "recipientAddress",
  "recipientCity",
  "recipientState",
  "recipientZip",
  "recipientCountry",
  "recipientAccountNumber",
  "secondTinNotice",
  "necBox1",
  "necBox2DirectSales",
  "necBox4FedTaxWithheld",
  "state1",
  "state1PayerId",
  "state1TaxWithheld",
  "state2",
  "state2PayerId",
  "state2TaxWithheld"
];
var MISC_EXPORT_FIELDS = [
  "formType",
  "taxYear",
  "corrected",
  "payerTinType",
  "payerTin",
  "payerName",
  "payerName2",
  "payerAddress",
  "payerCity",
  "payerState",
  "payerZip",
  "payerCountry",
  "payerPhone",
  "recipientTinType",
  "recipientTin",
  "recipientName",
  "recipientName2",
  "recipientAddress",
  "recipientCity",
  "recipientState",
  "recipientZip",
  "recipientCountry",
  "recipientAccountNumber",
  "secondTinNotice",
  "fatcaFilingRequirement",
  "miscBox1Rents",
  "miscBox2Royalties",
  "miscBox3OtherIncome",
  "miscBox4FedTaxWithheld",
  "miscBox5FishingBoat",
  "miscBox6Medical",
  "miscBox7DirectSales",
  "miscBox8SubstitutePayments",
  "miscBox9CropInsurance",
  "miscBox10AttorneyGrossProceeds",
  "miscBox11FishResale",
  "miscBox12Sec409A",
  "miscBox14ExcessGoldenParachute",
  "miscBox15NonqualDeferredComp",
  "state1",
  "state1PayerId",
  "state1TaxWithheld",
  "state2",
  "state2PayerId",
  "state2TaxWithheld"
];
var FIELD_MAP = new Map(
  FIELD_DEFINITIONS.map((f) => [f.key, f])
);
var HEADER_ALIASES = {
  formType: ["formtype", "form", "1099type", "returntype", "typeofform", "taxform"],
  taxYear: ["taxyear", "year", "filingyear", "calendaryear", "ty"],
  corrected: ["corrected", "correctedreturnindicator", "iscorrected", "correction"],
  payerTinType: ["payertintype", "payertaxidtype", "companytintype"],
  payerTin: ["payertin", "payertaxid", "payertaxpayeridnumber", "payerein", "companyein", "companytin", "senderetin"],
  payerName: ["payername", "payernameline1", "payerbusinessname", "companyname", "payer", "businessname"],
  payerName2: ["payername2", "payernameline2", "payerdba"],
  payerAddress: ["payeraddress", "payeraddressline1", "payerstreet", "payerstreetaddress", "companyaddress"],
  payerCity: ["payercity", "companycity"],
  payerState: ["payerstate", "companystate"],
  payerZip: ["payerzip", "payerzipcode", "payerpostalcode", "companyzip"],
  payerCountry: ["payercountry", "companycountry"],
  payerPhone: ["payerphone", "payertelephone", "companyphone"],
  recipientTinType: ["recipienttintype", "payeetintype", "vendortintype", "taxidtype", "tintype", "ssneintype", "contractortintype"],
  recipientTin: [
    "recipienttin",
    "recipienttaxid",
    "recipienttaxpayeridnumber",
    "payeetin",
    "payeetaxid",
    "vendortin",
    "vendortaxid",
    "taxid",
    "tin",
    "einssn",
    "ssnein",
    "ssn",
    "ein",
    "contractortin",
    "taxpayeridentificationnumber",
    "taxidentificationnumber",
    "federaltaxid",
    "1099taxid",
    "federalid",
    "fein",
    "w9tin"
  ],
  recipientName: [
    "recipientname",
    "recipientnameline1",
    "payeename",
    "vendorname",
    "vendor",
    "vendorfullname",
    "supplier",
    "suppliername",
    "contactdisplayname",
    "legalbusinessname",
    "contractorname",
    "contractor",
    "contractorcompany",
    "displayname",
    "fullname",
    "contactname",
    "companyorname",
    "name",
    "legalname",
    "w9name"
  ],
  recipientName2: ["recipientname2", "recipientnameline2", "payeename2", "vendorcompany", "dba", "businessname2"],
  recipientAddress: [
    "recipientaddress",
    "recipientaddressline1",
    "payeeaddress",
    "vendoraddress",
    "streetaddress",
    "addressline1",
    "addressline1billing",
    "streetline1",
    "billingstreet",
    "address",
    "street",
    "address1",
    "mailingaddress"
  ],
  recipientCity: ["recipientcity", "payeecity", "vendorcity", "billingcity", "city"],
  recipientState: ["recipientstate", "payeestate", "payeestatecode", "vendorstate", "billingstate", "billingstateprovince", "state", "st", "province"],
  recipientZip: [
    "recipientzip",
    "recipientzipcode",
    "payeezip",
    "vendorzip",
    "billingzip",
    "billingpostalcode",
    "zipcode",
    "zip",
    "postalcode",
    "postal",
    "zip5",
    "zipplus4"
  ],
  recipientCountry: ["recipientcountry", "payeecountry", "vendorcountry", "country"],
  recipientAccountNumber: ["recipientaccountnumber", "accountnumber", "accountno", "vendorid", "contractorid", "acctnum", "refnumber", "account"],
  recipientEmail: ["recipientemail", "payeeemail", "vendoremail", "contractoremail", "email", "emailaddress", "emailaddresses"],
  secondTinNotice: ["secondtinnotice", "2ndtinnotice", "secondtin"],
  fatcaFilingRequirement: ["fatcafilingrequirement", "fatca", "fatcarequirement"],
  necBox1: [
    "box1nonemployeecompensation",
    "nonemployeecompensation",
    "nonemployeecomp",
    "necbox1",
    "1099necbox1",
    "1099necbox1total",
    "box1nec",
    "nonempcomp",
    "contractorpayment",
    "paymentsamount",
    "totalpaid",
    "amountpaid",
    "paymentamount",
    "annualtotal",
    "total",
    "amount",
    "payments",
    "grosspayments",
    "nec",
    "box1"
  ],
  necBox2DirectSales: ["box2payermadedirectsales", "box2directsales", "directsales", "necdirectsales", "necbox2"],
  necBox4FedTaxWithheld: [
    "box4federalincometaxwithheld",
    "federalincometaxwithheld",
    "fedtaxwithheld",
    "taxwithheldfederal",
    "fedwithheld",
    "backupwithholding",
    "federalwithholding",
    "necbox4",
    "box4",
    "taxwithheld"
  ],
  miscBox1Rents: ["box1rents", "rents", "rent", "miscbox1", "1099miscbox1", "1099miscbox1rents", "rentalpayments"],
  miscBox2Royalties: ["box2royalties", "royalties", "royalty", "miscbox2", "1099miscbox2", "box2"],
  miscBox3OtherIncome: ["box3otherincome", "otherincome", "miscbox3", "1099miscbox3", "prizes", "box3"],
  miscBox4FedTaxWithheld: ["miscbox4", "1099miscbox4", "miscfedtaxwithheld"],
  miscBox5FishingBoat: ["box5fishingboatproceeds", "fishingboatproceeds", "fishingboat", "miscbox5", "box5"],
  miscBox6Medical: ["box6medicalandhealthcarepayments", "box6medical", "medicalhealthcare", "medicalpayments", "healthcarepayments", "medical", "miscbox6", "box6"],
  miscBox7DirectSales: ["box7payermadedirectsales", "miscbox7", "box7directsales"],
  miscBox8SubstitutePayments: ["box8substitutepaymentsinlieuofdividendsorinterest", "substitutepayments", "miscbox8", "box8"],
  miscBox9CropInsurance: ["box9cropinsuranceproceeds", "cropinsurance", "miscbox9", "box9"],
  miscBox10AttorneyGrossProceeds: [
    "box10grossproceedspaidtoanattorney",
    "grossproceedspaidtoanattorney",
    "attorneygrossproceeds",
    "grossproceedsattorney",
    "attorneyproceeds",
    "legalproceeds",
    "miscbox10",
    "box10"
  ],
  miscBox11FishResale: ["box11fishpurchasedforresale", "fishpurchasedforresale", "miscbox11", "box11"],
  miscBox12Sec409A: ["box12section409adeferrals", "section409adeferrals", "409adeferrals", "miscbox12", "box12"],
  miscBox14ExcessGoldenParachute: ["box14excessgoldenparachutepayments", "goldenparachute", "miscbox14", "box14"],
  miscBox15NonqualDeferredComp: ["box15nonqualifieddeferredcompensation", "nonqualifieddeferredcomp", "miscbox15", "box15"],
  state1: ["state1", "statebox", "withholdingstate", "filingstate", "state1code"],
  state1PayerId: ["payersstateno1", "payerstateno1", "state1payerid", "payerstateid", "statetaxid", "stateid1", "stateaccount1", "payersstatenumber"],
  state1TaxWithheld: ["stateincometaxwithheld1", "state1taxwithheld", "statetaxwithheld1", "statetaxwithheld"],
  state2: ["state2", "state2code"],
  state2PayerId: ["payersstateno2", "payerstateno2", "state2payerid", "stateid2"],
  state2TaxWithheld: ["stateincometaxwithheld2", "state2taxwithheld", "statetaxwithheld2"]
};
function normalizeHeaderName(raw) {
  return raw.replace(/^\uFEFF/, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
}

// src/core/csv.ts
function detectDelimiter(sample) {
  const firstLineEnd = sample.search(/\r?\n|\r/);
  const firstLine = firstLineEnd === -1 ? sample : sample.slice(0, firstLineEnd);
  let commas = 0;
  let tabs = 0;
  let semis = 0;
  let inQuotes = false;
  for (let i = 0; i < firstLine.length; i++) {
    const ch = firstLine[i];
    if (ch === '"') {
      if (inQuotes && firstLine[i + 1] === '"') {
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (!inQuotes) {
      if (ch === ",") commas++;
      else if (ch === "	") tabs++;
      else if (ch === ";") semis++;
    }
  }
  if (tabs > commas && tabs >= semis) return "	";
  if (semis > commas && semis > tabs) return ";";
  return ",";
}
function parseCsv(input) {
  const hadBom = input.startsWith("\uFEFF");
  const text = hadBom ? input.slice(1) : input;
  if (!text.trim()) {
    return { headers: [], rows: [], hadBom, delimiter: "," };
  }
  const delimiter = detectDelimiter(text);
  const records = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
      continue;
    }
    if (ch === '"') {
      inQuotes = true;
    } else if (ch === delimiter) {
      row.push(field);
      field = "";
    } else if (ch === "\r") {
      if (text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      records.push(row);
      row = [];
    } else if (ch === "\n") {
      row.push(field);
      field = "";
      records.push(row);
      row = [];
    } else {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    records.push(row);
  }
  const nonEmpty = records.filter((r) => r.some((cell) => cell.trim() !== ""));
  if (nonEmpty.length === 0) {
    return { headers: [], rows: [], hadBom, delimiter };
  }
  const headers = nonEmpty[0].map((h) => h.trim());
  const rows = nonEmpty.slice(1).map((r) => {
    if (r.length < headers.length) {
      return [...r, ...Array(headers.length - r.length).fill("")];
    }
    return r;
  });
  return { headers, rows, hadBom, delimiter };
}
function escapeCsvCell(raw, neutralizeFormulas) {
  let val = raw ?? "";
  if (neutralizeFormulas && val.length > 0 && /^[=+\-@\t\r]/.test(val)) {
    val = `'${val}`;
  }
  if (/[",\r\n]/.test(val)) {
    return `"${val.replace(/"/g, '""')}"`;
  }
  return val;
}
function serializeCsv(headers, rows, options = {}) {
  const eol = options.lineEnding ?? "\n";
  const neutralize = options.neutralizeFormulas ?? false;
  const lines = [headers.map((h) => escapeCsvCell(h, false)).join(",")];
  for (const r of rows) {
    lines.push(headers.map((_, idx) => escapeCsvCell(r[idx] ?? "", neutralize)).join(","));
  }
  const body = lines.join(eol) + eol;
  return options.includeBom ? `\uFEFF${body}` : body;
}

// src/core/validator.ts
function buildW9ChaseEmailText(entry, payerName = "our accounting team") {
  const safePayer = payerName.trim() || "our accounting team";
  const amount = "$" + entry.totalPayments.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return [
    `Subject: Action Needed: Form W-9 Request for ${entry.taxYear} ${entry.formType} Filing`,
    "",
    `Hi ${entry.recipientName},`,
    "",
    `We are preparing ${entry.taxYear} IRS ${entry.formType} filings (${amount} recorded for the year) and need a completed, signed IRS Form W-9 before the ${RULES_2026.deadlineDisplay} deadline.`,
    "",
    `Issue flagged during pre-flight check: ${entry.reason}.`,
    "",
    "For security, please return your signed W-9 via your preferred encrypted portal or secure file drop (do not reply with an unencrypted SSN over email). You can download the blank official Form W-9 directly from irs.gov/fw9.",
    "",
    `Thank you,`,
    safePayer
  ].join("\n");
}
function autoMapHeaders(headers, preferredForm = "1099-NEC") {
  const mapping = {};
  const usedHeaders = /* @__PURE__ */ new Set();
  const aliasEntries = Object.entries(HEADER_ALIASES);
  for (const h of headers) {
    const norm = normalizeHeaderName(h);
    if (!norm) continue;
    for (const [fieldKey, aliases] of aliasEntries) {
      if (mapping[fieldKey]) continue;
      if (preferredForm === "1099-MISC" && fieldKey === "necBox1" && ["amount", "total", "box1"].includes(norm)) {
        continue;
      }
      if (preferredForm === "1099-NEC" && fieldKey === "miscBox1Rents" && norm === "box1") {
        continue;
      }
      if (aliases.includes(norm)) {
        mapping[fieldKey] = h;
        usedHeaders.add(h);
        break;
      }
    }
  }
  for (const h of headers) {
    if (usedHeaders.has(h)) continue;
    const norm = normalizeHeaderName(h);
    if (norm.length < 4) continue;
    for (const [fieldKey, aliases] of aliasEntries) {
      if (mapping[fieldKey]) continue;
      if (preferredForm === "1099-MISC" && fieldKey.startsWith("necBox")) continue;
      if (preferredForm === "1099-NEC" && fieldKey.startsWith("miscBox") && !norm.includes("misc") && !norm.includes("rent") && !norm.includes("royalt") && !norm.includes("medical") && !norm.includes("attorney")) {
        continue;
      }
      if (aliases.some((alias) => alias.length >= 6 && norm.includes(alias))) {
        mapping[fieldKey] = h;
        usedHeaders.add(h);
        break;
      }
    }
  }
  return mapping;
}
function detectFormType(raw, rowMap, fallback) {
  const s = (raw ?? "").trim().toUpperCase();
  if (s.includes("MISC")) return "1099-MISC";
  if (s.includes("NEC")) return "1099-NEC";
  const hasMiscBox = Boolean(
    rowMap.miscBox1Rents && rowMap.miscBox1Rents.trim() || rowMap.miscBox2Royalties && rowMap.miscBox2Royalties.trim() || rowMap.miscBox3OtherIncome && rowMap.miscBox3OtherIncome.trim() || rowMap.miscBox6Medical && rowMap.miscBox6Medical.trim() || rowMap.miscBox10AttorneyGrossProceeds && rowMap.miscBox10AttorneyGrossProceeds.trim()
  );
  const hasNecBox = Boolean(rowMap.necBox1 && rowMap.necBox1.trim());
  if (hasMiscBox && !hasNecBox) return "1099-MISC";
  return fallback;
}
function cleanMoney(raw) {
  const original = raw ?? "";
  const trimmed = original.trim();
  if (trimmed === "") {
    return { value: "", numeric: 0, changed: false };
  }
  let s = trimmed;
  let isAccountingNegative = false;
  if (/^\(.*\)$/.test(s)) {
    isAccountingNegative = true;
    s = s.slice(1, -1).trim();
  }
  const stripped = s.replace(/usd/gi, "").replace(/[$,\s]/g, "");
  if (stripped === "" || stripped === "-" || stripped === "\u2014" || stripped.toLowerCase() === "n/a" || stripped.toLowerCase() === "none") {
    return {
      value: "",
      numeric: 0,
      changed: true,
      code: "money_blanked_placeholder",
      warning: `Replaced non-numeric placeholder "${trimmed}" with blank box.`
    };
  }
  const parsed = Number(stripped);
  if (!Number.isFinite(parsed)) {
    return {
      value: trimmed,
      numeric: 0,
      changed: false,
      code: "invalid_money",
      error: `Invalid currency amount "${trimmed}". Enter plain digits with up to 2 decimal places.`
    };
  }
  const signed = isAccountingNegative ? -Math.abs(parsed) : parsed;
  if (Math.abs(signed) < 5e-3) {
    return {
      value: "",
      numeric: 0,
      changed: true,
      code: "money_zero_blanked"
    };
  }
  const rounded = Math.round(signed * 100) / 100;
  const formatted = rounded.toFixed(2);
  const changed = trimmed !== formatted;
  if (rounded < 0) {
    return {
      value: formatted,
      numeric: rounded,
      changed,
      code: "negative_money",
      warning: `Negative amount "${formatted}" detected. IRIS typically rejects negative boxes; net credits/refunds or file a corrected return.`
    };
  }
  return {
    value: formatted,
    numeric: rounded,
    changed,
    code: changed ? "money_cleaned" : void 0
  };
}
var PLACEHOLDER_TINS = /* @__PURE__ */ new Set([
  "000000000",
  "111111111",
  "222222222",
  "333333333",
  "444444444",
  "555555555",
  "666666666",
  "777777777",
  "888888888",
  "999999999",
  "123456789",
  "987654321"
]);
function formatTinDigits(digits, tinType, mode) {
  if (digits.length !== 9) return digits;
  if (mode === "digits") return digits;
  if (tinType === "EIN") {
    return `${digits.slice(0, 2)}-${digits.slice(2)}`;
  }
  return `${digits.slice(0, 3)}-${digits.slice(3, 5)}-${digits.slice(5)}`;
}
function cleanTin(raw, explicitType, mode, isSyntheticDemo = false) {
  const original = (raw ?? "").trim();
  const typeUpper = (explicitType ?? "").trim().toUpperCase();
  let inferredType = "";
  if (typeUpper.startsWith("E")) inferredType = "EIN";
  else if (typeUpper.startsWith("S")) inferredType = "SSN";
  else if (typeUpper.startsWith("I")) inferredType = "ITIN";
  else if (typeUpper.startsWith("A")) inferredType = "ATIN";
  if (!original) {
    return {
      formatted: "",
      digits: "",
      inferredType,
      status: "missing",
      changed: false,
      code: "tin_missing",
      severity: "error",
      message: "Missing TIN (SSN/EIN). Collect a signed Form W-9 before uploading to IRS IRIS."
    };
  }
  if (/^\d+(?:\.\d+)?[eE][+-]?\d+$/.test(original)) {
    return {
      formatted: original,
      digits: "",
      inferredType,
      status: "scientific_notation",
      changed: false,
      code: "tin_scientific_notation",
      severity: "error",
      message: `Excel corrupted TIN into scientific notation ("${original}"). Trailing digits cannot be recovered automatically \u2014 re-enter from original Form W-9.`
    };
  }
  if (/[*xX#•]/.test(original)) {
    return {
      formatted: original,
      digits: "",
      inferredType,
      status: "masked",
      changed: false,
      code: "tin_masked",
      severity: "error",
      message: `Masked TIN ("${original}") cannot be filed with IRS IRIS. Retrieve full 9-digit TIN from Form W-9.`
    };
  }
  if (!inferredType) {
    if (/^\d{2}-\d{7}$/.test(original)) inferredType = "EIN";
    else if (/^\d{3}-\d{2}-\d{4}$/.test(original)) inferredType = "SSN";
  }
  const digitsOnly = original.replace(/[\s\-./]/g, "");
  if (!/^\d+$/.test(digitsOnly)) {
    return {
      formatted: original,
      digits: "",
      inferredType,
      status: "invalid_length",
      changed: false,
      code: "tin_invalid_chars",
      severity: "error",
      message: `TIN "${original}" contains invalid non-digit characters.`
    };
  }
  if (digitsOnly.length === 7 || digitsOnly.length === 8) {
    const padded = digitsOnly.padStart(9, "0");
    const effType2 = inferredType || "EIN";
    const formatted2 = formatTinDigits(padded, effType2, mode);
    return {
      formatted: formatted2,
      digits: padded,
      inferredType: effType2,
      status: "fixed_leading_zero",
      changed: true,
      code: "tin_leading_zero_restored",
      severity: "warning",
      message: `Excel stripped leading zero(s) from TIN ("${original}" -> "${formatted2}"). Auto-padded to 9 digits \u2014 verify against signed W-9.`
    };
  }
  if (digitsOnly.length !== 9) {
    return {
      formatted: original,
      digits: "",
      inferredType,
      status: "invalid_length",
      changed: false,
      code: "tin_invalid_length",
      severity: "error",
      message: `TIN "${original}" has ${digitsOnly.length} digits (must be exactly 9 digits).`
    };
  }
  const effType = inferredType || (digitsOnly.startsWith("9") ? "ITIN" : "EIN");
  const formatted = formatTinDigits(digitsOnly, effType, mode);
  if (!isSyntheticDemo && PLACEHOLDER_TINS.has(digitsOnly)) {
    return {
      formatted,
      digits: digitsOnly,
      inferredType: effType,
      status: "placeholder",
      changed: original !== formatted,
      code: "tin_placeholder",
      severity: "error",
      message: `Placeholder/test TIN "${formatted}" detected. Replace with verified 9-digit W-9 TIN before IRIS upload.`
    };
  }
  const changed = original !== formatted;
  return {
    formatted,
    digits: digitsOnly,
    inferredType: effType,
    status: "valid",
    changed,
    code: changed ? "tin_reformatted" : void 0,
    severity: changed ? "autofix" : void 0,
    message: changed ? `Reformatted TIN from "${original}" to "${formatted}" (${mode === "digits" ? "9 digits, no hyphens" : "hyphenated"}).` : void 0
  };
}
function cleanZip(raw) {
  const original = (raw ?? "").trim();
  if (!original) {
    return { value: "", changed: false };
  }
  if (/^\d+(?:\.\d+)?[eE][+-]?\d+$/.test(original)) {
    return {
      value: original,
      changed: false,
      code: "zip_scientific_notation",
      severity: "error",
      message: `Excel converted ZIP code "${original}" to scientific notation.`
    };
  }
  const digits = original.replace(/[\s\-]/g, "");
  if (!/^\d+$/.test(digits)) {
    return { value: original, changed: false };
  }
  if (digits.length === 3 || digits.length === 4) {
    const padded = digits.padStart(5, "0");
    return {
      value: padded,
      changed: true,
      code: "zip_leading_zero_restored",
      severity: "autofix",
      message: `Restored stripped leading zero(s) on ZIP code ("${original}" -> "${padded}").`
    };
  }
  if (digits.length === 8) {
    const padded = digits.padStart(9, "0");
    return {
      value: padded,
      changed: true,
      code: "zip_leading_zero_restored",
      severity: "autofix",
      message: `Restored stripped leading zero on 9-digit ZIP+4 ("${original}" -> "${padded}").`
    };
  }
  if (digits.length === 9 && original.includes("-")) {
    return {
      value: digits,
      changed: true,
      code: "zip_hyphen_stripped",
      severity: "autofix",
      message: `Removed hyphen from ZIP+4 per IRS IRIS rule ("${original}" -> "${digits}").`
    };
  }
  if (digits.length === 5 || digits.length === 9) {
    return { value: digits, changed: original !== digits };
  }
  return {
    value: original,
    changed: false,
    code: "zip_invalid_length",
    severity: "warning",
    message: `US ZIP code "${original}" has ${digits.length} digits (expected 5 or 9 continuous digits).`
  };
}
function cleanState(raw) {
  const original = (raw ?? "").trim();
  if (!original) return { value: "", changed: false };
  const upper = original.toUpperCase();
  if (VALID_STATE_CODES.has(upper)) {
    return {
      value: upper,
      changed: original !== upper,
      code: original !== upper ? "state_uppercased" : void 0,
      severity: original !== upper ? "autofix" : void 0
    };
  }
  const mapped = STATE_NAME_TO_CODE[upper];
  if (mapped) {
    return {
      value: mapped,
      changed: true,
      code: "state_name_mapped",
      severity: "autofix",
      message: `Mapped full state name "${original}" to 2-letter USPS code "${mapped}".`
    };
  }
  return {
    value: upper,
    changed: original !== upper,
    code: "state_invalid",
    severity: "error",
    message: `Invalid US state/territory code "${original}".`
  };
}
function cleanYn(raw) {
  const original = (raw ?? "").trim();
  if (!original) return { value: "", changed: false };
  const upper = original.toUpperCase();
  if (upper === "Y" || upper === "N") {
    return { value: upper, changed: original !== upper };
  }
  if (["YES", "TRUE", "1", "X", "CHECKED", "ON"].includes(upper)) {
    return {
      value: "Y",
      changed: true,
      code: "yn_normalized",
      severity: "autofix",
      message: `Normalized checkbox indicator "${original}" to "Y".`
    };
  }
  if (["NO", "FALSE", "0", "UNCHECKED", "OFF"].includes(upper)) {
    return {
      value: "N",
      changed: true,
      code: "yn_normalized",
      severity: "autofix",
      message: `Normalized checkbox indicator "${original}" to "N".`
    };
  }
  return {
    value: original,
    changed: false,
    code: "yn_invalid",
    severity: "error",
    message: `Checkbox indicator "${original}" must be "Y", "N", or blank.`
  };
}
function getCell(rawRow, headersIndex, colName) {
  if (!colName) return "";
  const idx = headersIndex.get(colName);
  if (idx === void 0) return "";
  return rawRow[idx] ?? "";
}
function round2(n) {
  return Math.round(n * 100) / 100;
}
function getExportFieldKeys(formType) {
  return formType === "1099-MISC" ? MISC_EXPORT_FIELDS : NEC_EXPORT_FIELDS;
}
function validateAndFixDataset(inputCsvText, options = {}) {
  const parsed = parseCsv(inputCsvText);
  const defaultForm = options.defaultFormType ?? "1099-NEC";
  const defaultYear = options.defaultTaxYear ?? String(RULES_2026.taxYear);
  const tinFormat = options.tinFormat ?? "digits";
  const isSyntheticDemo = Boolean(options.isSyntheticDemo);
  const autoMap = autoMapHeaders(parsed.headers, defaultForm);
  const mapping = { ...autoMap };
  if (options.mappingOverride) {
    for (const [k, v] of Object.entries(options.mappingOverride)) {
      if (v === null) {
        delete mapping[k];
      } else if (v !== void 0) {
        mapping[k] = v;
      }
    }
  }
  const mappedHeadersSet = new Set(Object.values(mapping).filter(Boolean));
  const unmappedHeaders = parsed.headers.filter((h) => !mappedHeadersSet.has(h));
  const headersIndex = /* @__PURE__ */ new Map();
  parsed.headers.forEach((h, i) => headersIndex.set(h, i));
  const issues = [];
  const cleanedRows = [];
  let scientificNotationCount = 0;
  let zipLeadingZeroFixedCount = 0;
  let tinLeadingZeroFixedCount = 0;
  let moneyCleanedCount = 0;
  if (parsed.hadBom) {
    issues.push({
      rowNumber: 0,
      recipientName: "File-level",
      field: "row",
      code: "utf8_bom_stripped",
      severity: "autofix",
      message: "Stripped UTF-8 BOM header bytes from input CSV for clean IRS IRIS upload parsing."
    });
  }
  const pushIssue = (issue, rowCounters) => {
    issues.push(issue);
    if (issue.severity === "error") rowCounters.err++;
    else if (issue.severity === "warning") rowCounters.warn++;
    else if (issue.severity === "autofix") rowCounters.fix++;
  };
  for (let i = 0; i < parsed.rows.length; i++) {
    const rawRow = parsed.rows[i];
    const rowNumber = i + 1;
    const counters = { err: 0, warn: 0, fix: 0 };
    const rawValues = {};
    for (const [k, colName] of Object.entries(mapping)) {
      if (!colName) continue;
      rawValues[k] = getCell(rawRow, headersIndex, colName);
    }
    const formType = detectFormType(rawValues.formType, rawValues, defaultForm);
    const rawYear = (rawValues.taxYear ?? "").trim();
    let taxYear = defaultYear;
    if (rawYear) {
      if (/^20\d{2}$/.test(rawYear)) {
        taxYear = rawYear;
      } else {
        pushIssue({
          rowNumber,
          recipientName: (rawValues.recipientName ?? "").trim() || `Row ${rowNumber}`,
          field: "taxYear",
          code: "invalid_tax_year",
          severity: "warning",
          message: `Unexpected tax year "${rawYear}"; defaulted to ${defaultYear}. Verify before upload.`,
          originalValue: rawYear,
          fixedValue: defaultYear
        }, counters);
      }
    }
    const recipientName = (rawValues.recipientName ?? "").trim();
    const fields = {
      formType,
      taxYear
    };
    const payerNameVal = (rawValues.payerName ?? "").trim() || (options.defaultPayerName ?? "").trim();
    const payerTinRaw = (rawValues.payerTin ?? "").trim() || (options.defaultPayerTin ?? "").trim();
    if (!recipientName) {
      pushIssue({
        rowNumber,
        recipientName: `Row ${rowNumber}`,
        field: "recipientName",
        code: "recipient_name_missing",
        severity: "error",
        message: "Recipient name is required."
      }, counters);
    }
    const textKeys = [
      "payerName",
      "payerName2",
      "payerAddress",
      "payerCity",
      "payerCountry",
      "payerPhone",
      "recipientName",
      "recipientName2",
      "recipientAddress",
      "recipientCity",
      "recipientCountry",
      "recipientAccountNumber",
      "recipientEmail",
      "state1PayerId",
      "state2PayerId"
    ];
    for (const key of textKeys) {
      const raw = key === "payerName" ? payerNameVal : rawValues[key] ?? "";
      const cleaned = raw.replace(/[\r\n]+/g, " ").replace(/\s{2,}/g, " ").trim();
      fields[key] = cleaned;
      if (raw !== "" && raw !== cleaned) {
        pushIssue({
          rowNumber,
          recipientName: recipientName || `Row ${rowNumber}`,
          field: key,
          code: "whitespace_trimmed",
          severity: "autofix",
          message: `Cleaned extra whitespace/line breaks in ${FIELD_MAP.get(key)?.label ?? key}.`,
          originalValue: raw,
          fixedValue: cleaned
        }, counters);
      }
    }
    if (!fields.recipientAddress) {
      pushIssue({
        rowNumber,
        recipientName: recipientName || `Row ${rowNumber}`,
        field: "recipientAddress",
        code: "address_missing",
        severity: "warning",
        message: "Recipient street address is blank (required by IRS IRIS portal)."
      }, counters);
    }
    if (!fields.recipientCity) {
      pushIssue({
        rowNumber,
        recipientName: recipientName || `Row ${rowNumber}`,
        field: "recipientCity",
        code: "city_missing",
        severity: "warning",
        message: "Recipient city is blank."
      }, counters);
    }
    if (payerTinRaw) {
      const pTin = cleanTin(payerTinRaw, rawValues.payerTinType ?? "EIN", tinFormat, isSyntheticDemo);
      fields.payerTin = pTin.formatted;
      fields.payerTinType = pTin.inferredType || "EIN";
      if (pTin.code) {
        if (pTin.status === "scientific_notation") scientificNotationCount++;
        if (pTin.status === "fixed_leading_zero") tinLeadingZeroFixedCount++;
        pushIssue({
          rowNumber,
          recipientName: recipientName || `Row ${rowNumber}`,
          field: "payerTin",
          code: `payer_${pTin.code}`,
          severity: pTin.severity ?? "warning",
          message: `Payer: ${pTin.message}`,
          originalValue: payerTinRaw,
          fixedValue: pTin.formatted
        }, counters);
      }
    }
    const recTinRaw = rawValues.recipientTin ?? "";
    const rTin = cleanTin(recTinRaw, rawValues.recipientTinType ?? "", tinFormat, isSyntheticDemo);
    fields.recipientTin = rTin.formatted;
    fields.recipientTinType = rTin.inferredType || "";
    if (rTin.code) {
      if (rTin.status === "scientific_notation") scientificNotationCount++;
      if (rTin.status === "fixed_leading_zero") tinLeadingZeroFixedCount++;
      pushIssue({
        rowNumber,
        recipientName: recipientName || `Row ${rowNumber}`,
        field: "recipientTin",
        code: rTin.code,
        severity: rTin.severity ?? "error",
        message: rTin.message ?? "Invalid recipient TIN.",
        originalValue: recTinRaw,
        fixedValue: rTin.formatted
      }, counters);
    }
    for (const sKey of ["payerState", "recipientState", "state1", "state2"]) {
      const raw = rawValues[sKey] ?? "";
      if (!raw.trim()) {
        if (sKey === "recipientState") {
          pushIssue({
            rowNumber,
            recipientName: recipientName || `Row ${rowNumber}`,
            field: sKey,
            code: "state_missing",
            severity: "warning",
            message: "Recipient state is blank."
          }, counters);
        }
        fields[sKey] = "";
        continue;
      }
      const res = cleanState(raw);
      fields[sKey] = res.value;
      if (res.code && res.message) {
        pushIssue({
          rowNumber,
          recipientName: recipientName || `Row ${rowNumber}`,
          field: sKey,
          code: res.code,
          severity: res.severity ?? "autofix",
          message: res.message,
          originalValue: raw,
          fixedValue: res.value
        }, counters);
      }
    }
    for (const zKey of ["payerZip", "recipientZip"]) {
      const raw = rawValues[zKey] ?? "";
      if (!raw.trim()) {
        if (zKey === "recipientZip") {
          pushIssue({
            rowNumber,
            recipientName: recipientName || `Row ${rowNumber}`,
            field: zKey,
            code: "zip_missing",
            severity: "warning",
            message: "Recipient ZIP code is blank."
          }, counters);
        }
        fields[zKey] = "";
        continue;
      }
      const res = cleanZip(raw);
      fields[zKey] = res.value;
      if (res.code && res.message) {
        if (res.code === "zip_leading_zero_restored") zipLeadingZeroFixedCount++;
        pushIssue({
          rowNumber,
          recipientName: recipientName || `Row ${rowNumber}`,
          field: zKey,
          code: res.code,
          severity: res.severity ?? "autofix",
          message: res.message,
          originalValue: raw,
          fixedValue: res.value
        }, counters);
      }
    }
    for (const yKey of ["corrected", "secondTinNotice", "fatcaFilingRequirement", "necBox2DirectSales", "miscBox7DirectSales"]) {
      const raw = rawValues[yKey] ?? "";
      if (!raw.trim()) {
        fields[yKey] = "";
        continue;
      }
      const res = cleanYn(raw);
      fields[yKey] = res.value;
      if (res.code && res.message) {
        pushIssue({
          rowNumber,
          recipientName: recipientName || `Row ${rowNumber}`,
          field: yKey,
          code: res.code,
          severity: res.severity ?? "autofix",
          message: res.message,
          originalValue: raw,
          fixedValue: res.value
        }, counters);
      }
    }
    const moneyKeys = [
      "necBox1",
      "necBox4FedTaxWithheld",
      "miscBox1Rents",
      "miscBox2Royalties",
      "miscBox3OtherIncome",
      "miscBox4FedTaxWithheld",
      "miscBox5FishingBoat",
      "miscBox6Medical",
      "miscBox8SubstitutePayments",
      "miscBox9CropInsurance",
      "miscBox10AttorneyGrossProceeds",
      "miscBox11FishResale",
      "miscBox12Sec409A",
      "miscBox14ExcessGoldenParachute",
      "miscBox15NonqualDeferredComp",
      "state1TaxWithheld",
      "state2TaxWithheld"
    ];
    const numMap = {};
    let totalAllBoxes = 0;
    for (const mKey of moneyKeys) {
      const raw = rawValues[mKey] ?? "";
      const res = cleanMoney(raw);
      fields[mKey] = res.value;
      numMap[mKey] = res.numeric;
      if (!mKey.startsWith("state")) {
        totalAllBoxes = round2(totalAllBoxes + res.numeric);
      }
      if (res.changed || res.error || res.warning) {
        if (res.changed) moneyCleanedCount++;
        if (res.error) {
          pushIssue({
            rowNumber,
            recipientName: recipientName || `Row ${rowNumber}`,
            field: mKey,
            code: res.code ?? "invalid_money",
            severity: "error",
            message: res.error,
            originalValue: raw
          }, counters);
        } else if (res.warning) {
          pushIssue({
            rowNumber,
            recipientName: recipientName || `Row ${rowNumber}`,
            field: mKey,
            code: res.code ?? "money_warning",
            severity: "warning",
            message: res.warning,
            originalValue: raw,
            fixedValue: res.value
          }, counters);
        } else if (res.code === "money_zero_blanked") {
          pushIssue({
            rowNumber,
            recipientName: recipientName || `Row ${rowNumber}`,
            field: mKey,
            code: "money_zero_blanked",
            severity: "autofix",
            message: `Cleared unused zero box "${raw}" to blank (per IRS IRIS CSV rule: leave unused boxes blank).`,
            originalValue: raw,
            fixedValue: ""
          }, counters);
        } else if (res.code === "money_cleaned") {
          pushIssue({
            rowNumber,
            recipientName: recipientName || `Row ${rowNumber}`,
            field: mKey,
            code: "money_cleaned",
            severity: "autofix",
            message: `Stripped currency formatting ("${raw}" -> "${res.value}").`,
            originalValue: raw,
            fixedValue: res.value
          }, counters);
        }
      }
    }
    const necBox1 = formType === "1099-NEC" ? numMap.necBox1 || 0 : 0;
    const necBox4FedTaxWithheld = formType === "1099-NEC" ? numMap.necBox4FedTaxWithheld || 0 : 0;
    const miscBox1Rents = formType === "1099-MISC" ? numMap.miscBox1Rents || 0 : 0;
    const miscBox2Royalties = formType === "1099-MISC" ? numMap.miscBox2Royalties || 0 : 0;
    const miscBox3OtherIncome = formType === "1099-MISC" ? numMap.miscBox3OtherIncome || 0 : 0;
    const miscBox4FedTaxWithheld = formType === "1099-MISC" ? numMap.miscBox4FedTaxWithheld || 0 : 0;
    const miscBox6Medical = formType === "1099-MISC" ? numMap.miscBox6Medical || 0 : 0;
    const miscBox10AttorneyGrossProceeds = formType === "1099-MISC" ? numMap.miscBox10AttorneyGrossProceeds || 0 : 0;
    const backupWithholding = round2(necBox4FedTaxWithheld + miscBox4FedTaxWithheld);
    const primaryReportable = formType === "1099-NEC" ? necBox1 : round2(
      miscBox1Rents + miscBox2Royalties + miscBox3OtherIncome + (numMap.miscBox5FishingBoat || 0) + miscBox6Medical + (numMap.miscBox8SubstitutePayments || 0) + (numMap.miscBox9CropInsurance || 0) + miscBox10AttorneyGrossProceeds + (numMap.miscBox11FishResale || 0) + (numMap.miscBox12Sec409A || 0) + (numMap.miscBox14ExcessGoldenParachute || 0) + (numMap.miscBox15NonqualDeferredComp || 0)
    );
    const tinBlocked = !rTin.digits || rTin.status === "placeholder";
    const reasons = [];
    let thresholdStatus = "BELOW_THRESHOLD";
    if (backupWithholding >= RULES_2026.thresholds.backupWithholding) {
      thresholdStatus = "MUST_FILE";
      reasons.push(`Box 4 backup withholding ($${backupWithholding.toFixed(2)} > $0) triggers mandatory filing regardless of payment total.`);
    }
    if (formType === "1099-NEC") {
      if (necBox1 >= RULES_2026.thresholds.necBox1) {
        thresholdStatus = "MUST_FILE";
        reasons.push(`1099-NEC Box 1 ($${necBox1.toFixed(2)}) meets 2026 OBBBA $2,000 threshold.`);
      } else if (necBox1 >= 600 && thresholdStatus !== "MUST_FILE") {
        thresholdStatus = "BELOW_2026_THRESHOLD_STATE_CHECK";
        reasons.push(`1099-NEC Box 1 ($${necBox1.toFixed(2)}) is below 2026 federal $2,000 threshold ($600\u2013$1,999.99) \u2014 check state conformity before omitting.`);
      }
      if (fields.necBox2DirectSales === "Y") {
        thresholdStatus = "MUST_FILE";
        reasons.push("Box 2 Direct Sales indicator = Y ($5,000+ consumer products for resale).");
      }
    } else {
      if (miscBox2Royalties >= RULES_2026.thresholds.miscBox2Royalties) {
        thresholdStatus = "MUST_FILE";
        reasons.push(`MISC Box 2 Royalties ($${miscBox2Royalties.toFixed(2)}) meets unchanged $10 threshold.`);
      }
      if (miscBox10AttorneyGrossProceeds >= RULES_2026.thresholds.miscBox10AttorneyGrossProceeds) {
        thresholdStatus = "MUST_FILE";
        reasons.push(`MISC Box 10 Attorney Gross Proceeds ($${miscBox10AttorneyGrossProceeds.toFixed(2)}) meets unchanged $600 IRC 6045(f) threshold.`);
      }
      if (miscBox1Rents >= RULES_2026.thresholds.miscBox1Rents) {
        thresholdStatus = "MUST_FILE";
        reasons.push(`MISC Box 1 Rents ($${miscBox1Rents.toFixed(2)}) meets 2026 OBBBA $2,000 threshold.`);
      }
      if (miscBox3OtherIncome >= RULES_2026.thresholds.miscBox3OtherIncome) {
        thresholdStatus = "MUST_FILE";
        reasons.push(`MISC Box 3 Other Income ($${miscBox3OtherIncome.toFixed(2)}) meets 2026 OBBBA $2,000 threshold.`);
      }
      if (miscBox6Medical >= RULES_2026.thresholds.miscBox6Medical) {
        thresholdStatus = "MUST_FILE";
        reasons.push(`MISC Box 6 Medical & Health Care ($${miscBox6Medical.toFixed(2)}) meets 2026 OBBBA $2,000 threshold.`);
      }
      if ((numMap.miscBox8SubstitutePayments || 0) >= RULES_2026.thresholds.miscBox8SubstitutePayments) {
        thresholdStatus = "MUST_FILE";
        reasons.push(`MISC Box 8 Substitute Payments meets $10 threshold.`);
      }
      if ((numMap.miscBox5FishingBoat || 0) > 0) {
        thresholdStatus = "MUST_FILE";
        reasons.push("MISC Box 5 Fishing Boat Proceeds > $0 triggers filing.");
      }
      if ((numMap.miscBox9CropInsurance || 0) >= 600 || (numMap.miscBox11FishResale || 0) >= 600 || (numMap.miscBox12Sec409A || 0) >= 600 || (numMap.miscBox15NonqualDeferredComp || 0) >= 600) {
        thresholdStatus = "MUST_FILE";
        reasons.push("MISC Box 9/11/12/15 meets $600 statutory threshold.");
      }
      if (fields.miscBox7DirectSales === "Y") {
        thresholdStatus = "MUST_FILE";
        reasons.push("MISC Box 7 Direct Sales indicator = Y.");
      }
      if (thresholdStatus !== "MUST_FILE") {
        const checkState = miscBox1Rents >= 600 && miscBox1Rents < 2e3 || miscBox3OtherIncome >= 600 && miscBox3OtherIncome < 2e3 || miscBox6Medical >= 600 && miscBox6Medical < 2e3;
        if (checkState) {
          thresholdStatus = "BELOW_2026_THRESHOLD_STATE_CHECK";
          reasons.push("1099-MISC Rents/Other/Medical ($600\u2013$1,999.99) is below 2026 federal $2,000 threshold \u2014 verify state reporting rules.");
        }
      }
    }
    if (thresholdStatus === "BELOW_2026_THRESHOLD_STATE_CHECK") {
      const st = (fields.recipientState ?? "").trim().toUpperCase();
      const stRule = STATE_CONFORMITY_NOTES_2026[st];
      if (st === "WI" && (necBox1 >= 600 || miscBox1Rents >= 600)) {
        reasons.push(stRule.note);
        pushIssue({
          rowNumber,
          recipientName: recipientName || `Row ${rowNumber}`,
          field: "recipientState",
          code: "state_wi_600_threshold",
          severity: "warning",
          message: stRule.note
        }, counters);
      } else if (st === "MA" && formType === "1099-MISC" && miscBox1Rents >= 600) {
        reasons.push(stRule.note);
        pushIssue({
          rowNumber,
          recipientName: recipientName || `Row ${rowNumber}`,
          field: "recipientState",
          code: "state_ma_misc_600_check",
          severity: "warning",
          message: stRule.note
        }, counters);
      } else if (stRule) {
        reasons.push(stRule.note);
      } else if (st && !NO_INCOME_TAX_STATES.has(st) && !CFSF_PARTICIPATING_STATES.has(st)) {
        reasons.push(`${st} does not participate in IRS CF/SF \u2014 verify direct state filing rules for $600\u2013$1,999.99 payments.`);
      }
    }
    if (tinBlocked) {
      if (thresholdStatus === "MUST_FILE" || thresholdStatus === "BELOW_2026_THRESHOLD_STATE_CHECK") {
        thresholdStatus = "BLOCKED_TIN";
        reasons.unshift("Blocked from IRIS upload until valid 9-digit TIN is obtained via Form W-9.");
      } else if (primaryReportable > 0) {
        reasons.push("TIN is missing/invalid \u2014 collect Form W-9 in case cumulative payments reach threshold.");
      }
    }
    cleanedRows.push({
      rowNumber,
      formType,
      taxYear,
      fields,
      numeric: {
        primaryReportable,
        necBox1,
        miscBox1Rents,
        miscBox2Royalties,
        miscBox3OtherIncome,
        miscBox4FedTaxWithheld,
        necBox4FedTaxWithheld,
        miscBox6Medical,
        miscBox10AttorneyGrossProceeds,
        backupWithholding,
        totalAllBoxes
      },
      tinDigits: rTin.digits,
      tinStatus: rTin.status,
      thresholdStatus,
      thresholdReasons: reasons,
      issueCount: counters.err + counters.warn + counters.fix,
      errorCount: counters.err,
      warningCount: counters.warn,
      autoFixCount: counters.fix
    });
  }
  const dupBuckets = /* @__PURE__ */ new Map();
  for (const row of cleanedRows) {
    if (!row.tinDigits) continue;
    const payerDigits = (row.fields.payerTin ?? "").replace(/\D/g, "");
    const key = `${row.formType}__${row.taxYear}__${payerDigits}__${row.tinDigits}`;
    const list = dupBuckets.get(key) ?? [];
    list.push(row);
    dupBuckets.set(key, list);
  }
  const duplicateGroups = [];
  for (const [key, groupRows] of dupBuckets.entries()) {
    if (groupRows.length < 2) continue;
    const first = groupRows[0];
    const aggNec1 = round2(groupRows.reduce((s, r) => s + r.numeric.necBox1, 0));
    const aggMisc1 = round2(groupRows.reduce((s, r) => s + r.numeric.miscBox1Rents, 0));
    const aggMisc2 = round2(groupRows.reduce((s, r) => s + r.numeric.miscBox2Royalties, 0));
    const aggMisc3 = round2(groupRows.reduce((s, r) => s + r.numeric.miscBox3OtherIncome, 0));
    const aggMisc6 = round2(groupRows.reduce((s, r) => s + r.numeric.miscBox6Medical, 0));
    const aggMisc10 = round2(groupRows.reduce((s, r) => s + r.numeric.miscBox10AttorneyGrossProceeds, 0));
    const aggBackup = round2(groupRows.reduce((s, r) => s + r.numeric.backupWithholding, 0));
    const anyRowIndividually2000 = groupRows.some(
      (r) => r.numeric.necBox1 >= 2e3 || r.numeric.miscBox1Rents >= 2e3 || r.numeric.miscBox3OtherIncome >= 2e3 || r.numeric.miscBox6Medical >= 2e3
    );
    const crosses2000 = !anyRowIndividually2000 && (aggNec1 >= 2e3 || aggMisc1 >= 2e3 || aggMisc3 >= 2e3 || aggMisc6 >= 2e3);
    const anyRowException = groupRows.some(
      (r) => r.numeric.miscBox2Royalties >= 10 || r.numeric.miscBox10AttorneyGrossProceeds >= 600 || r.numeric.backupWithholding > 0
    );
    const crossesException = !anyRowException && (aggMisc2 >= 10 || aggMisc10 >= 600 || aggBackup > 0);
    const dup = {
      key,
      formType: first.formType,
      taxYear: first.taxYear,
      payerTinDigits: (first.fields.payerTin ?? "").replace(/\D/g, ""),
      recipientTinDigits: first.tinDigits,
      recipientTinFormatted: first.fields.recipientTin ?? first.tinDigits,
      recipientNames: Array.from(new Set(groupRows.map((r) => r.fields.recipientName || `Row ${r.rowNumber}`))),
      rowNumbers: groupRows.map((r) => r.rowNumber),
      rowCount: groupRows.length,
      aggregatedNecBox1: aggNec1,
      aggregatedMiscBox1Rents: aggMisc1,
      aggregatedMiscBox2Royalties: aggMisc2,
      aggregatedMiscBox3Other: aggMisc3,
      aggregatedMiscBox6Medical: aggMisc6,
      aggregatedMiscBox10Attorney: aggMisc10,
      aggregatedBackupWithholding: aggBackup,
      crosses2000ThresholdViaAggregation: crosses2000,
      crossesExceptionThresholdViaAggregation: crossesException
    };
    duplicateGroups.push(dup);
    for (const r of groupRows) {
      r.duplicateGroupKey = key;
      if (crosses2000 || crossesException) {
        if (r.thresholdStatus !== "BLOCKED_TIN") {
          r.thresholdStatus = "MUST_FILE";
        }
        r.thresholdReasons.push(
          `Duplicate TIN aggregated across rows ${dup.rowNumbers.join(", ")}: combined total crosses 2026 filing threshold \u2014 consolidate before IRIS upload!`
        );
      }
      issues.push({
        rowNumber: r.rowNumber,
        recipientName: r.fields.recipientName || `Row ${r.rowNumber}`,
        field: "recipientTin",
        code: crosses2000 || crossesException ? "dup_tin_crosses_threshold" : "dup_tin",
        severity: crosses2000 || crossesException ? "error" : "warning",
        message: crosses2000 ? `Duplicate TIN across ${groupRows.length} rows (${dup.rowNumbers.join(", ")}) totals $${(aggNec1 + aggMisc1 + aggMisc3 + aggMisc6).toFixed(2)}, crossing the 2026 $2,000 threshold!` : `Duplicate recipient TIN appears on ${groupRows.length} rows (${dup.rowNumbers.join(", ")}). Consolidate into 1 IRS form per payer/recipient/form type.`
      });
      if (crosses2000 || crossesException) r.errorCount++;
      else r.warningCount++;
      r.issueCount++;
    }
  }
  const w9ChaseList = [];
  for (const row of cleanedRows) {
    if (row.tinStatus === "missing" || row.tinStatus === "scientific_notation" || row.tinStatus === "masked" || row.tinStatus === "invalid_length" || row.tinStatus === "placeholder") {
      const reasonMap = {
        missing: "Missing TIN \u2014 request signed Form W-9",
        scientific_notation: "Excel corrupted TIN to scientific notation \u2014 re-collect Form W-9",
        masked: "Masked TIN \u2014 request unmasked 9-digit Form W-9",
        invalid_length: "Invalid TIN digit length \u2014 verify Form W-9",
        placeholder: "Placeholder/test TIN \u2014 replace with verified Form W-9",
        valid: "",
        fixed_leading_zero: ""
      };
      w9ChaseList.push({
        rowNumber: row.rowNumber,
        formType: row.formType,
        taxYear: row.taxYear,
        recipientName: row.fields.recipientName || `Row ${row.rowNumber}`,
        recipientEmail: row.fields.recipientEmail || "",
        recipientAddress: [row.fields.recipientAddress, row.fields.recipientCity, row.fields.recipientState, row.fields.recipientZip].filter(Boolean).join(", "),
        reason: reasonMap[row.tinStatus],
        totalPayments: row.numeric.primaryReportable,
        originalTin: row.fields.recipientTin || ""
      });
    }
  }
  const formSet = /* @__PURE__ */ new Set();
  const yearSet = /* @__PURE__ */ new Set();
  const groupBuckets = /* @__PURE__ */ new Map();
  for (const r of cleanedRows) {
    formSet.add(r.formType);
    yearSet.add(r.taxYear);
    const gKey = `${r.formType}__${r.taxYear}`;
    const list = groupBuckets.get(gKey) ?? [];
    list.push(r);
    groupBuckets.set(gKey, list);
  }
  const groups = [];
  let totalUploadFiles = 0;
  let totalBatches = 0;
  for (const [key, gRows] of groupBuckets.entries()) {
    const first = gRows[0];
    const exportFieldKeys = getExportFieldKeys(first.formType);
    const exportHeaders = exportFieldKeys.map((fk) => FIELD_MAP.get(fk)?.irisHeader ?? fk);
    const mustFileRows = gRows.filter((r) => r.thresholdStatus === "MUST_FILE").length;
    const upload250Parts = Math.max(mustFileRows > 0 ? Math.ceil(mustFileRows / RULES_2026.irisMaxRowsPerCsv) : 0, 0);
    const transmittal100Batches = Math.max(mustFileRows > 0 ? Math.ceil(mustFileRows / RULES_2026.irisMaxFormsPerBatch) : 0, 0);
    totalUploadFiles += upload250Parts;
    totalBatches += transmittal100Batches;
    groups.push({
      key,
      formType: first.formType,
      taxYear: first.taxYear,
      totalRows: gRows.length,
      mustFileRows,
      below2026StateCheckRows: gRows.filter((r) => r.thresholdStatus === "BELOW_2026_THRESHOLD_STATE_CHECK").length,
      belowThresholdRows: gRows.filter((r) => r.thresholdStatus === "BELOW_THRESHOLD").length,
      blockedTinRows: gRows.filter((r) => r.thresholdStatus === "BLOCKED_TIN").length,
      upload250Parts,
      transmittal100Batches,
      totalReportableDollars: round2(gRows.reduce((s, r) => s + r.numeric.primaryReportable, 0)),
      exportHeaders,
      exportFieldKeys
    });
  }
  const mixedFormTypes = formSet.size > 1;
  const mixedTaxYears = yearSet.size > 1;
  if (mixedFormTypes) {
    issues.push({
      rowNumber: 0,
      recipientName: "File-level",
      field: "formType",
      code: "mixed_form_types",
      severity: "warning",
      message: `Mixed form types detected (${Array.from(formSet).join(", ")}). IRS IRIS requires 1 form type per CSV \u2014 FormTidy auto-splits them in the ZIP export.`
    });
  }
  if (mixedTaxYears) {
    issues.push({
      rowNumber: 0,
      recipientName: "File-level",
      field: "taxYear",
      code: "mixed_tax_years",
      severity: "warning",
      message: `Mixed tax years detected (${Array.from(yearSet).join(", ")}). IRS IRIS requires 1 tax year per CSV \u2014 FormTidy auto-splits them in the ZIP export.`
    });
  }
  const errorCount = issues.filter((i) => i.severity === "error").length;
  const warningCount = issues.filter((i) => i.severity === "warning").length;
  const autoFixCount = issues.filter((i) => i.severity === "autofix").length;
  const mustFileTotal = cleanedRows.filter((r) => r.thresholdStatus === "MUST_FILE").length;
  const stateCheckTotal = cleanedRows.filter((r) => r.thresholdStatus === "BELOW_2026_THRESHOLD_STATE_CHECK").length;
  const belowTotal = cleanedRows.filter((r) => r.thresholdStatus === "BELOW_THRESHOLD").length;
  const blockedTotal = cleanedRows.filter((r) => r.thresholdStatus === "BLOCKED_TIN").length;
  return {
    parsedMeta: {
      headers: parsed.headers,
      rawRowCount: parsed.rows.length,
      hadBom: parsed.hadBom,
      delimiter: parsed.delimiter
    },
    mapping,
    unmappedHeaders,
    tinFormat,
    rows: cleanedRows,
    issues,
    duplicateGroups,
    w9ChaseList,
    groups,
    mixedFormTypes,
    mixedTaxYears,
    detectedFormTypes: Array.from(formSet),
    detectedTaxYears: Array.from(yearSet),
    summary: {
      totalRows: cleanedRows.length,
      mustFileRows: mustFileTotal,
      below2026ThresholdStateCheckRows: stateCheckTotal,
      belowThresholdRows: belowTotal,
      blockedTinRows: blockedTotal,
      errorCount,
      warningCount,
      autoFixCount,
      duplicateGroupCount: duplicateGroups.length,
      splitInvoiceThresholdCrossCount: duplicateGroups.filter((d) => d.crosses2000ThresholdViaAggregation || d.crossesExceptionThresholdViaAggregation).length,
      w9ChaseCount: w9ChaseList.length,
      scientificNotationCount,
      zipLeadingZeroFixedCount,
      tinLeadingZeroFixedCount,
      moneyCleanedCount,
      totalBackupWithholdingDollars: round2(cleanedRows.reduce((s, r) => s + r.numeric.backupWithholding, 0)),
      totalReportableDollars: round2(cleanedRows.reduce((s, r) => s + r.numeric.primaryReportable, 0)),
      estimatedUpload250Files: totalUploadFiles,
      estimatedTransmittal100Batches: totalBatches,
      readyForIris: errorCount === 0 && blockedTotal === 0 && mustFileTotal > 0
    }
  };
}

// src/core/zip.ts
var CRC32_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) {
    c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
  }
  CRC32_TABLE[i] = c >>> 0;
}
function crc32(bytes) {
  let crc = 4294967295;
  for (let i = 0; i < bytes.length; i++) {
    crc = CRC32_TABLE[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
  }
  return (crc ^ 4294967295) >>> 0;
}
function dosDateTime(date) {
  const year = Math.max(1980, date.getUTCFullYear());
  const month = date.getUTCMonth() + 1;
  const day = date.getUTCDate();
  const hours = date.getUTCHours();
  const minutes = date.getUTCMinutes();
  const seconds = Math.floor(date.getUTCSeconds() / 2);
  const dosTime = hours << 11 | minutes << 5 | seconds;
  const dosDate = year - 1980 << 9 | month << 5 | day;
  return { dosTime, dosDate };
}
function buildZip(entries, now = /* @__PURE__ */ new Date()) {
  const encoder = new TextEncoder();
  const { dosTime, dosDate } = dosDateTime(now);
  const localParts = [];
  const centralParts = [];
  const prepared = [];
  let offset = 0;
  for (const entry of entries) {
    const cleanName = entry.name.replace(/^\/+/, "").replace(/\\/g, "/");
    const nameBytes = encoder.encode(cleanName);
    const dataBytes = typeof entry.content === "string" ? encoder.encode(entry.content) : entry.content;
    const checksum = crc32(dataBytes);
    const lfh = new Uint8Array(30 + nameBytes.length);
    const lv = new DataView(lfh.buffer);
    lv.setUint32(0, 67324752, true);
    lv.setUint16(4, 20, true);
    lv.setUint16(6, 2048, true);
    lv.setUint16(8, 0, true);
    lv.setUint16(10, dosTime, true);
    lv.setUint16(12, dosDate, true);
    lv.setUint32(14, checksum, true);
    lv.setUint32(18, dataBytes.length, true);
    lv.setUint32(22, dataBytes.length, true);
    lv.setUint16(26, nameBytes.length, true);
    lv.setUint16(28, 0, true);
    lfh.set(nameBytes, 30);
    prepared.push({ nameBytes, dataBytes, crc: checksum, offset });
    localParts.push(lfh, dataBytes);
    offset += lfh.length + dataBytes.length;
  }
  const centralOffset = offset;
  let centralSize = 0;
  for (const item of prepared) {
    const cdh = new Uint8Array(46 + item.nameBytes.length);
    const cv = new DataView(cdh.buffer);
    cv.setUint32(0, 33639248, true);
    cv.setUint16(4, 20, true);
    cv.setUint16(6, 20, true);
    cv.setUint16(8, 2048, true);
    cv.setUint16(10, 0, true);
    cv.setUint16(12, dosTime, true);
    cv.setUint16(14, dosDate, true);
    cv.setUint32(16, item.crc, true);
    cv.setUint32(20, item.dataBytes.length, true);
    cv.setUint32(24, item.dataBytes.length, true);
    cv.setUint16(28, item.nameBytes.length, true);
    cv.setUint16(30, 0, true);
    cv.setUint16(32, 0, true);
    cv.setUint16(34, 0, true);
    cv.setUint16(36, 0, true);
    cv.setUint32(38, 0, true);
    cv.setUint32(42, item.offset, true);
    cdh.set(item.nameBytes, 46);
    centralParts.push(cdh);
    centralSize += cdh.length;
  }
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 101010256, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, prepared.length, true);
  ev.setUint16(10, prepared.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, centralOffset, true);
  ev.setUint16(20, 0, true);
  const totalLength = offset + centralSize + eocd.length;
  const out = new Uint8Array(totalLength);
  let pos = 0;
  for (const part of localParts) {
    out.set(part, pos);
    pos += part.length;
  }
  for (const part of centralParts) {
    out.set(part, pos);
    pos += part.length;
  }
  out.set(eocd, pos);
  return out;
}

// src/core/splitter.ts
function selectRows(rows, scope) {
  if (scope === "all_rows") return rows;
  if (scope === "include_state_check") {
    return rows.filter(
      (r) => r.thresholdStatus === "MUST_FILE" || r.thresholdStatus === "BELOW_2026_THRESHOLD_STATE_CHECK"
    );
  }
  return rows.filter((r) => r.thresholdStatus === "MUST_FILE");
}
function slugForm(formType) {
  return formType.toLowerCase();
}
function rowsToCsv(formType, rows) {
  const fieldKeys = getExportFieldKeys(formType);
  const headers = fieldKeys.map((fk) => FIELD_MAP.get(fk)?.irisHeader ?? fk);
  const matrix = rows.map((r) => fieldKeys.map((fk) => r.fields[fk] ?? ""));
  return serializeCsv(headers, matrix, { lineEnding: "\n", includeBom: false, neutralizeFormulas: false });
}
function buildSplitPackage(result, options = {}) {
  const scope = options.scope ?? "must_file";
  let selected = selectRows(result.rows, scope);
  if (typeof options.maxRowsPreview === "number" && options.maxRowsPreview > 0) {
    selected = selected.slice(0, options.maxRowsPreview);
  }
  const grouped = /* @__PURE__ */ new Map();
  for (const r of selected) {
    const key = `${r.formType}__${r.taxYear}`;
    const list = grouped.get(key) ?? [];
    list.push(r);
    grouped.set(key, list);
  }
  const upload250Files = [];
  const transmittal100Files = [];
  const manifestRows = [];
  for (const gRows of grouped.values()) {
    const { formType, taxYear } = gRows[0];
    const formSlug = slugForm(formType);
    const uploadTotalParts = Math.ceil(gRows.length / RULES_2026.irisMaxRowsPerCsv);
    for (let p = 0; p < uploadTotalParts; p++) {
      const start = p * RULES_2026.irisMaxRowsPerCsv;
      const chunk = gRows.slice(start, start + RULES_2026.irisMaxRowsPerCsv);
      const partNum = p + 1;
      const padded = String(partNum).padStart(2, "0");
      const fileName = `upload-250/iris-${formSlug}-${taxYear}-part-${padded}.csv`;
      const totalDollars = Math.round(chunk.reduce((s, r) => s + r.numeric.primaryReportable, 0) * 100) / 100;
      upload250Files.push({
        path: fileName,
        kind: "upload_250",
        formType,
        taxYear,
        partNumber: partNum,
        totalParts: uploadTotalParts,
        rowCount: chunk.length,
        startRow: start + 1,
        endRow: start + chunk.length,
        totalDollars,
        csv: rowsToCsv(formType, chunk)
      });
      manifestRows.push({
        batchId: `UPL-${formSlug.toUpperCase()}-${taxYear}-${padded}`,
        kind: "upload_250",
        fileName,
        formType,
        taxYear,
        partNumber: partNum,
        recordCount: chunk.length,
        totalDollars,
        firstRecipient: chunk[0]?.fields.recipientName ?? "",
        lastRecipient: chunk[chunk.length - 1]?.fields.recipientName ?? ""
      });
    }
    const batchTotalParts = Math.ceil(gRows.length / RULES_2026.irisMaxFormsPerBatch);
    for (let b = 0; b < batchTotalParts; b++) {
      const start = b * RULES_2026.irisMaxFormsPerBatch;
      const chunk = gRows.slice(start, start + RULES_2026.irisMaxFormsPerBatch);
      const partNum = b + 1;
      const padded = String(partNum).padStart(2, "0");
      const fileName = `batches-100/batch-${padded}-${formSlug}-${taxYear}.csv`;
      const totalDollars = Math.round(chunk.reduce((s, r) => s + r.numeric.primaryReportable, 0) * 100) / 100;
      transmittal100Files.push({
        path: fileName,
        kind: "transmittal_100",
        formType,
        taxYear,
        partNumber: partNum,
        totalParts: batchTotalParts,
        rowCount: chunk.length,
        startRow: start + 1,
        endRow: start + chunk.length,
        totalDollars,
        csv: rowsToCsv(formType, chunk)
      });
      manifestRows.push({
        batchId: `TX-${formSlug.toUpperCase()}-${taxYear}-${padded}`,
        kind: "transmittal_100",
        fileName,
        formType,
        taxYear,
        partNumber: partNum,
        recordCount: chunk.length,
        totalDollars,
        firstRecipient: chunk[0]?.fields.recipientName ?? "",
        lastRecipient: chunk[chunk.length - 1]?.fields.recipientName ?? ""
      });
    }
  }
  const manifestCsv = serializeCsv(
    ["Batch ID", "Package Type", "File Path", "Form Type", "Tax Year", "Part", "Record Count", "Total Dollars", "First Recipient", "Last Recipient"],
    manifestRows.map((m) => [
      m.batchId,
      m.kind === "upload_250" ? "IRIS Upload CSV (max 250)" : "Transmittal Batch (max 100)",
      m.fileName,
      m.formType,
      m.taxYear,
      String(m.partNumber),
      String(m.recordCount),
      m.totalDollars.toFixed(2),
      m.firstRecipient,
      m.lastRecipient
    ]),
    { neutralizeFormulas: true }
  );
  const w9ChaseCsv = serializeCsv(
    ["Source Row", "Form Type", "Tax Year", "Recipient Name", "Email", "Address", "Total Payments", "Current TIN Value", "Action Needed"],
    result.w9ChaseList.map((w) => [
      String(w.rowNumber),
      w.formType,
      w.taxYear,
      w.recipientName,
      w.recipientEmail,
      w.recipientAddress,
      w.totalPayments.toFixed(2),
      w.originalTin,
      w.reason
    ]),
    { neutralizeFormulas: true }
  );
  const auditIssuesCsv = serializeCsv(
    ["Source Row", "Severity", "Code", "Field", "Recipient", "Original Value", "Fixed Value", "Message"],
    result.issues.map((i) => [
      i.rowNumber === 0 ? "FILE" : String(i.rowNumber),
      i.severity.toUpperCase(),
      i.code,
      i.field,
      i.recipientName,
      i.originalValue ?? "",
      i.fixedValue ?? "",
      i.message
    ]),
    { neutralizeFormulas: true }
  );
  const readmeTxt = [
    "FormTidy 1099 \u2014 IRS IRIS Pre-Flight Export Package (Hype Support)",
    "=================================================================",
    "",
    "IMPORTANT HONESTY & COMPLIANCE DISCLOSURE:",
    "- FormTidy 1099 is a 100% local, zero-upload data-preparation tool.",
    "- FormTidy 1099 is NOT tax or legal advice, and is NOT an IRS A2A transmitter.",
    "- You upload these cleaned CSV files into your OWN free IRS IRIS Taxpayer Portal account",
    "  (requires an approved IRS IRIS TCC; note IRS warns new TCC approval can take up to 45 days).",
    "- Legacy IRS FIRE retired at the end of 2026; legacy FIRE TCCs do not transfer to IRIS.",
    "- 2026 Form 1099-NEC deadline: Monday, February 1, 2027 (statutory Jan 31 falls on Sunday).",
    "",
    "PACKAGE CONTENTS:",
    `- upload-250/   : ${upload250Files.length} CSV file(s), max ${RULES_2026.irisMaxRowsPerCsv} records/file, 1 form type & 1 tax year per file.`,
    `- batches-100/  : ${transmittal100Files.length} CSV file(s), max ${RULES_2026.irisMaxFormsPerBatch} forms/submission transmittal batch.`,
    "- batch-manifest.csv   : Totals, counts, and recipient ranges for CPA sign-off.",
    `- w9-chase-checklist.csv : ${result.w9ChaseList.length} vendor(s) requiring a valid Form W-9 TIN before filing.`,
    `- audit-issues.csv     : ${result.issues.length} logged error(s), warning(s), and auto-fix(es).`,
    "",
    "BEFORE UPLOADING TO IRS IRIS:",
    "1. Always download the latest official CSV template for your tax year from the IRIS Taxpayer Portal.",
    `2. Verify TIN format matches your downloaded IRIS template (this export used: ${result.tinFormat === "digits" ? "9 continuous digits without hyphens" : "hyphenated XX-XXXXXXX / XXX-XX-XXXX"}).`,
    "3. Do NOT open and re-save cleaned CSVs in Microsoft Excel (Excel strips leading zeros from ZIPs/TINs).",
    "4. Review below-$2,000 rows ($600-$1,999.99) for state-level 1099 conformity.",
    "5. Resolve all rows listed in w9-chase-checklist.csv before transmittal.",
    "",
    "Support: jimmywosupport@proton.me | https://formtidy1099.com",
    ""
  ].join("\n");
  return {
    scope,
    upload250Files,
    transmittal100Files,
    manifestRows,
    manifestCsv,
    w9ChaseCsv,
    auditIssuesCsv,
    readmeTxt,
    totalIncludedRows: selected.length
  };
}
function buildExportZip(pkg, result) {
  const entries = [
    { name: "README-IRIS-UPLOAD-GUIDE.txt", content: pkg.readmeTxt },
    { name: "batch-manifest.csv", content: pkg.manifestCsv },
    {
      name: "batch-manifest.json",
      content: JSON.stringify(
        {
          generatedBy: "FormTidy 1099 (100% local zero-upload)",
          taxYearRules: RULES_2026.taxYear,
          tinFormat: result.tinFormat,
          exportScope: pkg.scope,
          summary: result.summary,
          batches: pkg.manifestRows
        },
        null,
        2
      )
    },
    { name: "w9-chase-checklist.csv", content: pkg.w9ChaseCsv },
    { name: "audit-issues.csv", content: pkg.auditIssuesCsv }
  ];
  for (const f of pkg.upload250Files) {
    entries.push({ name: f.path, content: f.csv });
  }
  for (const f of pkg.transmittal100Files) {
    entries.push({ name: f.path, content: f.csv });
  }
  return buildZip(entries);
}
function buildSamplePreviewCsv(result, maxRows = 5) {
  const mustFile = result.rows.filter((r) => r.thresholdStatus === "MUST_FILE");
  const pool = mustFile.length > 0 ? mustFile : result.rows;
  const firstForm = pool[0]?.formType ?? "1099-NEC";
  const sampleRows = pool.filter((r) => r.formType === firstForm).slice(0, maxRows);
  return rowsToCsv(firstForm, sampleRows);
}

// src/core/sample.ts
var FIRST_NAMES = [
  "Alex",
  "Morgan",
  "Jordan",
  "Taylor",
  "Casey",
  "Riley",
  "Quinn",
  "Avery",
  "Jamie",
  "Rowan",
  "Parker",
  "Sage",
  "Devon",
  "Skyler",
  "Emerson",
  "Finley",
  "Hayden",
  "Kendall",
  "Logan",
  "Reese"
];
var LAST_NAMES = [
  "Mercer",
  "Vance",
  "Holloway",
  "Alden",
  "Keller",
  "Sato",
  "Patel",
  "Navarro",
  "Benson",
  "Harlow",
  "Olsen",
  "Diaz",
  "Cho",
  "Bennett",
  "Kowalski",
  "Brooks",
  "Nolan",
  "Tanner",
  "Gomez",
  "Reeves"
];
var BUSINESS_SUFFIXES = ["Design Lab LLC", "Consulting", "Media Studio", "Advisory Group", "Analytics Inc", "Editorial Services", "Creative Works", "Field Tech"];
var CITIES = [
  { city: "Boston", state: "MA", zip: "2108" },
  // Excel-stripped leading zero!
  { city: "Hoboken", state: "NJ", zip: "7030" },
  // Excel-stripped leading zero!
  { city: "Hartford", state: "Connecticut", zip: "06103-1234" },
  // Full state name + hyphenated ZIP+4
  { city: "Austin", state: "TX", zip: "78701" },
  { city: "Seattle", state: "WA", zip: "98101" },
  { city: "Denver", state: "CO", zip: "80202" },
  { city: "Chicago", state: "IL", zip: "60606" },
  { city: "San Diego", state: "California", zip: "92101" },
  // Full state name
  { city: "Portland", state: "OR", zip: "97204" },
  { city: "Atlanta", state: "GA", zip: "30303" },
  { city: "Burlington", state: "VT", zip: "5401" },
  // Stripped leading zero!
  { city: "New York", state: "ny", zip: "10007" }
  // lowercase state
];
function moneyFmt(n, dirtyIndex) {
  const fixed = n.toFixed(2);
  const parts = fixed.split(".");
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (dirtyIndex % 3 === 0) return `$${parts.join(".")}`;
  if (dirtyIndex % 5 === 0) return `$ ${parts[0]}.${parts[1]}`;
  return fixed;
}
function generateDirtyDemoCsv() {
  const headers = [
    "Form Type",
    "Tax Year",
    "Payer TIN Type",
    "Payer TIN",
    "Payer Name",
    "Payer Address",
    "Payer City",
    "Payer State",
    "Payer ZIP",
    "Recipient TIN Type",
    "Recipient TIN",
    "Recipient Name",
    "Recipient Address",
    "Recipient City",
    "Recipient State",
    "Recipient ZIP",
    "Recipient Email",
    "Box 1 - Nonemployee Compensation",
    "Box 2 - Payer Made Direct Sales",
    "Box 4 - Federal Income Tax Withheld",
    "Box 1 - Rents",
    "Box 2 - Royalties",
    "Box 3 - Other Income",
    "Box 6 - Medical and Health Care Payments",
    "Box 10 - Gross Proceeds Paid to an Attorney"
  ];
  const payer = ["EIN", "99-0012345", "Northwind Demo Holdings LLC", "100 Congress Ave Suite 400", "Austin", "TX", "78701"];
  const rows = [];
  for (let i = 1; i <= 265; i++) {
    const fn = FIRST_NAMES[(i - 1) % FIRST_NAMES.length];
    const ln = LAST_NAMES[i * 3 % LAST_NAMES.length];
    const suffix = i % 2 === 0 ? ` ${BUSINESS_SUFFIXES[i % BUSINESS_SUFFIXES.length]}` : "";
    let name = `${fn} ${ln}${suffix} (Demo)`;
    const loc = CITIES[i % CITIES.length];
    let state = loc.state;
    let zip = loc.zip;
    let tinType = i % 2 === 0 ? "EIN" : "SSN";
    let tin = tinType === "EIN" ? `99-${String(1e6 + i * 7).slice(-7)}` : `900-${String(10 + i % 80)}-${String(1e3 + i * 3).slice(-4)}`;
    let nec1 = moneyFmt(2150 + i * 137 % 14800 + i % 4 * 0.25, i);
    let directSales = i % 40 === 0 ? "yes" : "0";
    let backupWh = i % 27 === 0 ? "0.00" : "";
    if (i === 4 || i === 112) {
      tin = "9.00123E+08";
    } else if (i === 9 || i === 88) {
      tin = "81234567";
    } else if (i === 15 || i === 145) {
      tin = "";
    } else if (i === 23) {
      tin = "***-**-4829";
    } else if (i === 31) {
      state = "ZZ";
    } else if (i === 12) {
      tinType = "EIN";
      tin = "99-8877665";
      name = "Split-Invoice Studio LLC (Demo)";
      nec1 = "$850.00";
    } else if (i === 13) {
      tinType = "EIN";
      tin = "998877665";
      name = "Split-Invoice Studio LLC (Demo)";
      nec1 = "$900.00";
    } else if (i === 14) {
      tinType = "EIN";
      tin = "99-8877665";
      name = "Split-Invoice Studio LLC (Demo)";
      nec1 = "$650.00";
    } else if (i >= 50 && i <= 62) {
      nec1 = moneyFmt(650 + (i - 50) * 95, i);
    } else if (i === 63) {
      nec1 = "$450.00";
      backupWh = "$108.00";
    } else if (i === 64 || i === 65) {
      nec1 = "$320.00";
    }
    rows.push([
      "1099-NEC",
      "2026",
      ...payer,
      tinType,
      tin,
      name,
      `${100 + i} Demo Market St`,
      loc.city,
      state,
      zip,
      `${fn.toLowerCase()}.${ln.toLowerCase()}${i}@example.invalid`,
      nec1,
      directSales,
      backupWh,
      "0.00",
      // Dirty zero in unused MISC box!
      "",
      "",
      "",
      ""
    ]);
  }
  const miscCases = [
    { name: "Harbor Properties LLC (Demo)", tinType: "EIN", tin: "99-2000101", rents: "$18,400.00", zip: "2110" },
    { name: "Beacon Office Suites (Demo)", tinType: "EIN", tin: "99-2000102", rents: "$1,500.00" },
    // Below 2026 $2,000 Rents threshold
    { name: "Alder Music Publishing (Demo)", tinType: "EIN", tin: "99-2000103", royalties: "$24.50" },
    // >= $10 MUST FILE!
    { name: "Oak Press Royalties (Demo)", tinType: "SSN", tin: "900-44-1004", royalties: "$8.00" },
    // < $10
    { name: "Northside Law LLP Settlement (Demo)", tinType: "EIN", tin: "99-2000105", attorney: "$1,250.00" },
    // >= $600 MUST FILE!
    { name: "Westbridge Legal Escrow (Demo)", tinType: "EIN", tin: "99-2000106", attorney: "$550.00" },
    // < $600
    { name: "Metro Clinic Group (Demo)", tinType: "EIN", tin: "99-2000107", medical: "$3,400.00", state: "Massachusetts" },
    // >= $2,000
    { name: "River Dental Care (Demo)", tinType: "EIN", tin: "99-2000108", medical: "$1,100.00" },
    // Below 2026 $2,000
    { name: "Apex Prize Winner (Demo)", tinType: "SSN", tin: "900-44-1009", other: "$2,500.00" },
    // >= $2,000
    { name: "Small Contest Award (Demo)", tinType: "SSN", tin: "900-44-1010", other: "$300.00", backupWh: "$72.00" },
    // Backup WH > 0 -> MUST FILE!
    { name: "Granite Royalties Trust (Demo)", tinType: "EIN", tin: "99-2000111", royalties: "$142.00" },
    { name: "Cascade Warehouse Rent (Demo)", tinType: "EIN", tin: "99-2000112", rents: "$6,000.00" },
    { name: "Summit Legal Proceeds (Demo)", tinType: "EIN", tin: "99-2000113", attorney: "$9,800.00" },
    { name: "Clearview Diagnostics (Demo)", tinType: "EIN", tin: "99-2000114", medical: "$2,050.00" },
    { name: "Pinehurst Licensing (Demo)", tinType: "EIN", tin: "99-2000115", royalties: "$49.00", zip: "7002" }
  ];
  miscCases.forEach((c, idx) => {
    rows.push([
      "1099-MISC",
      "2026",
      ...payer,
      c.tinType,
      c.tin,
      c.name,
      `${500 + idx} Example Way`,
      "Boston",
      c.state ?? "MA",
      c.zip ?? "02108",
      `demo-misc-${idx + 1}@example.invalid`,
      "0.00",
      "",
      c.backupWh ?? "",
      c.rents ?? "",
      c.royalties ?? "",
      c.other ?? "",
      c.medical ?? "",
      c.attorney ?? ""
    ]);
  });
  return serializeCsv(headers, rows, { lineEnding: "\n", includeBom: false });
}
export {
  CFSF_PARTICIPATING_STATES,
  FIELD_DEFINITIONS,
  FIELD_MAP,
  HEADER_ALIASES,
  MISC_EXPORT_FIELDS,
  NEC_EXPORT_FIELDS,
  NO_INCOME_TAX_STATES,
  RULES_2026,
  STATE_CONFORMITY_NOTES_2026,
  STATE_NAME_TO_CODE,
  VALID_STATE_CODES,
  autoMapHeaders,
  buildExportZip,
  buildSamplePreviewCsv,
  buildSplitPackage,
  buildW9ChaseEmailText,
  buildZip,
  cleanMoney,
  cleanState,
  cleanTin,
  cleanYn,
  cleanZip,
  crc32,
  formatTinDigits,
  generateDirtyDemoCsv,
  getExportFieldKeys,
  normalizeHeaderName,
  parseCsv,
  serializeCsv,
  validateAndFixDataset
};
