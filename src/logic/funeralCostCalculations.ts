export interface FuneralCostInput {
  serviceType: string;
  ceremonySize: string;
  casketUrnSelection: string;
  locationTier: string;
  optionalServices: string;
}

export interface FuneralCostResult {
  totalCostLow: number;
  totalCostHigh: number;
  serviceCostLow: number;
  serviceCostHigh: number;
  merchandiseCostLow: number;
  merchandiseCostHigh: number;
  savingsIndicator: string;
  breakdown: { label: string; valueLow: string; valueHigh: string }[];
}

const SERVICE_TYPE_BASE: Record<string, [number, number]> = {
  'direct-cremation': [1000, 2500],
  'cremation-memorial': [3000, 6000],
  'traditional-burial': [5000, 10000],
  'full-service-burial': [8000, 15000],
  'green-burial': [2000, 5000],
};

const CEREMONY_SIZE_MULT: Record<string, [number, number]> = {
  'intimate': [0.7, 0.8],
  'small': [0.85, 0.95],
  'medium': [1.0, 1.1],
  'large': [1.2, 1.4],
  'very-large': [1.4, 1.7],
};

const CASKET_URN: Record<string, [number, number]> = {
  'basic-urn': [50, 200],
  'decorative-urn': [200, 800],
  'basic-casket': [1000, 2500],
  'mid-range-casket': [2500, 5000],
  'premium-casket': [5000, 12000],
};

const LOCATION_MULT: Record<string, [number, number]> = {
  'rural': [0.7, 0.8],
  'suburban': [0.9, 1.0],
  'urban': [1.1, 1.3],
  'major-metro': [1.3, 1.6],
};

const OPTIONAL_SERVICES: Record<string, [number, number]> = {
  'none': [0, 0],
  'basic': [500, 1500],
  'standard': [1500, 3500],
  'full': [3500, 7000],
  'premium': [7000, 15000],
};

function fmt(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
}

export function calculateFuneralCost(input: FuneralCostInput): FuneralCostResult {
  const service = SERVICE_TYPE_BASE[input.serviceType] ?? SERVICE_TYPE_BASE['traditional-burial']!;
  const ceremony = CEREMONY_SIZE_MULT[input.ceremonySize] ?? CEREMONY_SIZE_MULT['medium']!;
  const casket = CASKET_URN[input.casketUrnSelection] ?? CASKET_URN['mid-range-casket']!;
  const location = LOCATION_MULT[input.locationTier] ?? LOCATION_MULT['suburban']!;
  const optional = OPTIONAL_SERVICES[input.optionalServices] ?? OPTIONAL_SERVICES['none']!;

  const serviceCostLow = Math.round(service[0] * ceremony[0] * location[0]);
  const serviceCostHigh = Math.round(service[1] * ceremony[1] * location[1]);

  const merchandiseCostLow = casket[0];
  const merchandiseCostHigh = casket[1];

  const totalCostLow = serviceCostLow + merchandiseCostLow + optional[0];
  const totalCostHigh = serviceCostHigh + merchandiseCostHigh + optional[1];

  let savingsIndicator = 'Standard';
  if (input.serviceType === 'direct-cremation' || input.serviceType === 'green-burial') {
    savingsIndicator = 'Cost-Saving';
  } else if (input.serviceType === 'full-service-burial' && input.casketUrnSelection === 'premium-casket') {
    savingsIndicator = 'Premium';
  }

  const breakdown: FuneralCostResult['breakdown'] = [
    { label: 'Service & Facility Fees', valueLow: fmt(serviceCostLow), valueHigh: fmt(serviceCostHigh) },
    { label: 'Casket / Urn', valueLow: fmt(merchandiseCostLow), valueHigh: fmt(merchandiseCostHigh) },
    { label: 'Optional Services', valueLow: fmt(optional[0]), valueHigh: fmt(optional[1]) },
    { label: 'Total Estimated Cost', valueLow: fmt(totalCostLow), valueHigh: fmt(totalCostHigh) },
    { label: 'Cost Category', valueLow: savingsIndicator, valueHigh: savingsIndicator },
  ];

  return { totalCostLow, totalCostHigh, serviceCostLow, serviceCostHigh, merchandiseCostLow, merchandiseCostHigh, savingsIndicator, breakdown };
}
