// District names must match GeoJSON feature.properties.name (UPPERCASE)
export const mockData = {
  "West Bengal": {
    approvals: 2045,
    categories: [
      { name: "Building Plan Approval", count: 450 },
      { name: "Fertiliser Dealer Licence Registration", count: 320 },
      { name: "Cotton Dealer Licence Registration", count: 150 },
      { name: "Fertiliser Manufacturer Licence Registration", count: 85 },
      { name: "Registration of Boilers Manufacturers", count: 210 },
      { name: "Automated Testing Station (ATS) Registration", count: 180 },
      { name: "Preliminary ATS Registration Certificate", count: 400 },
      { name: "Vehicle Scrapping Facility Registration", count: 250 },
    ],
  },
  "DARJEELING": {
    approvals: 125,
    categories: [
      { name: "Building Plan Approval", count: 30 },
      { name: "Tea Garden Registration", count: 45 },
      { name: "Tourism Agency Licence", count: 50 },
    ],
  },
  "JALPAIGURI": {
    approvals: 90,
    categories: [
      { name: "Forest Produce Transport Permit", count: 40 },
      { name: "Tea Estate Trade Licence", count: 50 },
    ],
  },
  "ALIPURDUAR": {
    approvals: 78,
    categories: [
      { name: "Forest Produce Transport Permit", count: 35 },
      { name: "Building Plan Approval", count: 43 },
    ],
  },
  "COOCHBEHAR": {
    approvals: 112,
    categories: [
      { name: "Trade Licence", count: 55 },
      { name: "Building Plan Approval", count: 57 },
    ],
  },
  "UTTAR DINAJPUR": {
    approvals: 98,
    categories: [
      { name: "Agricultural Licence", count: 60 },
      { name: "Building Plan Approval", count: 38 },
    ],
  },
  "DAKSHIN DINAJPUR": {
    approvals: 85,
    categories: [
      { name: "Agricultural Licence", count: 45 },
      { name: "Trade Licence", count: 40 },
    ],
  },
  "MALDA": {
    approvals: 145,
    categories: [
      { name: "Mango Export Licence", count: 70 },
      { name: "Trade Licence", count: 75 },
    ],
  },
  "MURSHIDABAD": {
    approvals: 210,
    categories: [
      { name: "Silk Industry Registration", count: 100 },
      { name: "Trade Licence", count: 110 },
    ],
  },
  "BIRBHUM": {
    approvals: 130,
    categories: [
      { name: "Mining Permit", count: 60 },
      { name: "Building Plan Approval", count: 70 },
    ],
  },
  "KOLKATA": {
    approvals: 850,
    categories: [
      { name: "Building Plan Approval", count: 300 },
      { name: "Trade Licence", count: 250 },
      { name: "Fire Safety Certificate", count: 150 },
      { name: "Restaurant Licence", count: 150 },
    ],
  },
  "HOWRAH": {
    approvals: 420,
    categories: [
      { name: "Factory Licence", count: 200 },
      { name: "Pollution Control Board Clearance", count: 120 },
      { name: "Building Plan Approval", count: 100 },
    ],
  },
  "HOOGHLY": {
    approvals: 310,
    categories: [
      { name: "Factory Licence", count: 150 },
      { name: "Trade Licence", count: 160 },
    ],
  },
  "NADIA": {
    approvals: 175,
    categories: [
      { name: "Agricultural Licence", count: 85 },
      { name: "Trade Licence", count: 90 },
    ],
  },
  "NORTH 24 PARGANAS": {
    approvals: 520,
    categories: [
      { name: "Building Plan Approval", count: 220 },
      { name: "Trade Licence", count: 180 },
      { name: "Fire Safety Certificate", count: 120 },
    ],
  },
  "SOUTH 24 PARGANAS": {
    approvals: 340,
    categories: [
      { name: "Building Plan Approval", count: 150 },
      { name: "Fishing Licence", count: 110 },
      { name: "Trade Licence", count: 80 },
    ],
  },
  "PURBA BARDHAMAN": {
    approvals: 280,
    categories: [
      { name: "Agricultural Licence", count: 130 },
      { name: "Trade Licence", count: 150 },
    ],
  },
  "PASCHIM BARDHAMAN": {
    approvals: 240,
    categories: [
      { name: "Mining Permit", count: 120 },
      { name: "Factory Licence", count: 120 },
    ],
  },
  "BANKURA": {
    approvals: 160,
    categories: [
      { name: "Mining Permit", count: 80 },
      { name: "Agricultural Licence", count: 80 },
    ],
  },
  "PURULIA": {
    approvals: 148,
    categories: [
      { name: "Mining Permit", count: 90 },
      { name: "Building Plan Approval", count: 58 },
    ],
  },
  "JHARGRAM": {
    approvals: 95,
    categories: [
      { name: "Forest Produce Transport Permit", count: 50 },
      { name: "Agricultural Licence", count: 45 },
    ],
  },
  "PURBA MEDINIPUR": {
    approvals: 220,
    categories: [
      { name: "Fishing Licence", count: 100 },
      { name: "Trade Licence", count: 120 },
    ],
  },
  "PASCHIM MEDINIPUR": {
    approvals: 195,
    categories: [
      { name: "Agricultural Licence", count: 95 },
      { name: "Mining Permit", count: 100 },
    ],
  },
  "KALIMPONG": {
    approvals: 68,
    categories: [
      { name: "Tourism Agency Licence", count: 40 },
      { name: "Tea Garden Registration", count: 28 },
    ],
  },
};

export const getDistrictData = (districtName) => {
  if (mockData[districtName]) {
    return mockData[districtName];
  }
  // Fallback for unrecognized names
  const baseCount = (districtName.length * 13) + 50;
  return {
    approvals: baseCount,
    categories: [
      { name: "Building Plan Approval", count: Math.floor(baseCount * 0.4) },
      { name: "Trade Licence", count: Math.floor(baseCount * 0.3) },
      { name: "Fire Safety Certificate", count: Math.floor(baseCount * 0.2) },
      { name: "Shop Establishment Registration", count: Math.floor(baseCount * 0.1) },
    ],
  };
};
