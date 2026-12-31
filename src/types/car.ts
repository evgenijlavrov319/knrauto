export interface BrandInfo {
  slug: string;
  name: string;
  nameRu: string;
  country: string;
}

export interface EngineSpec {
  id: string;
  code: string;
  name: string;
  displacement: string;
  fuel: 'Бензин АИ-92' | 'Бензин АИ-95' | 'Бензин АИ-92/95' | 'Дизель' | 'Гибрид' | 'Электро';
  powerHp: number;
  torqueNm: number;
  drive: '2WD' | '4WD' | '2WD / 4WD';
  transmission: string;
  oilVolumeL: number;
  powertrainType?: 'ice' | 'hybrid' | 'ev';
  taxPowerHp?: number;
  taxNotes?: string;
  notes?: string;
}

export type MaintenanceAction = 'replace' | 'check' | 'service';

export interface MaintenanceTask {
  name: string;
  action: MaintenanceAction;
  consumableId?: string;
  fluidId?: string;
  notes?: string;
}

export interface MaintenanceStep {
  code: string;
  mileageKm: number;
  months: number;
  title: string;
  description: string;
  estimatedDealerWorkRub: number;
  estimatedIndependentWorkRub: number;
  tasks: MaintenanceTask[];
}

export type ConsumableCategory =
  | 'Фильтры'
  | 'Тормозная система'
  | 'Зажигание'
  | 'Щётки стеклоочистителя'
  | 'Трансмиссия и ремни'
  | 'Подвеска и рулевое'
  | 'Электрика и АКБ';

export type AnalogTier = 'premium' | 'optimal' | 'budget';

export interface AnalogPart {
  brand: string;
  partNumber: string;
  tier: AnalogTier;
  approxPriceRub: number;
  notes?: string;
}

export interface ConsumableItem {
  id: string;
  category: ConsumableCategory;
  name: string;
  oemNumber: string;
  oemBrand: string;
  approxOemPriceRub: number;
  unit: string;
  compatibleEngines: string[]; // 'all' or engine ids
  intervalKm?: number;
  notes?: string;
  analogs: AnalogPart[];
}

export interface FluidProduct {
  brand: string;
  name: string;
  sku: string;
  approxPriceRub: number;
}

export interface FluidSpec {
  id: string;
  system: 'Двигатель' | 'Коробка передач' | 'Охлаждение' | 'Тормозная система' | 'Полный привод' | 'Омыватель';
  name: string;
  viscosity?: string;
  specifications: string[];
  volumeL: string;
  intervalKm: number;
  intervalMonths: number;
  compatibleEngines: string[]; // 'all' or engine ids
  oemNumber?: string;
  approxPriceRub: number;
  recommendedBrands: string[];
  recommendedProducts?: FluidProduct[];
  notes?: string;
}

export interface FuseItem {
  slot: string;
  amperage: string; // e.g., "15A", "30A", "Relay"
  type: 'mini' | 'micro' | 'std' | 'relay' | 'maxi';
  consumer: string;
  symptom?: string;
  notes?: string;
}

export interface FuseBox {
  id: 'cabin' | 'engine';
  name: string;
  location: string;
  accessTip: string;
  imageNote: string;
  fuses: FuseItem[];
}

export type ErrorSeverity = 'low' | 'medium' | 'high';

export interface ErrorCode {
  code: string;
  title: string;
  system: string;
  severity: ErrorSeverity;
  symptoms: string[];
  causes: string[];
  solutions: string[];
  canDrive: boolean;
}

export interface CommonIssue {
  id: string;
  title: string;
  mileageRange: string;
  frequency: 'Частая' | 'Средняя' | 'Редкая';
  system: string;
  description: string;
  fix: string;
  approxCostRub: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SeoMeta {
  title: string;
  description: string;
}

export interface WheelsAndBattery {
  boltPattern: string;
  centerBoreMm: string;
  fasteners: string;
  wheelTorqueNm: string;
  tirePressureBar: string;
  spareWheel: string;
  sizes: {
    rim: string;
    tire: string;
    width: string;
    offsetEt: string;
    type: 'Штатный' | 'Допустимый';
  }[];
  battery: {
    dimensionsMm: string;
    capacityAh: string;
    ccaA: string;
    polarity: string;
    caseType: string;
    notes: string;
    analogs: {
      brand: string;
      model: string;
      sku: string;
      approxPriceRub: number;
    }[];
  };
  lamps: {
    position: string;
    type: string;
    note?: string;
  }[];
}

export interface CarModelData {
  id: string;
  brand: BrandInfo;
  slug: string;
  name: string;
  nameRu: string;
  generation: string;
  years: string;
  bodyType: string;
  popularityRank: number;
  updatedAt: string;
  summary: string;
  assembly: string;
  groundClearanceMm: number;
  tankVolumeL: number;
  techSpecs?: { label: string; value: string }[];
  wheelsAndBattery?: WheelsAndBattery;
  seo: {
    overview: SeoMeta;
    to: SeoMeta;
    rashodniki: SeoMeta;
    maslo: SeoMeta;
    predohraniteli: SeoMeta;
    oshibki: SeoMeta;
    shiny: SeoMeta;
  };
  engines: EngineSpec[];
  maintenance: MaintenanceStep[];
  consumables: ConsumableItem[];
  fluids: FluidSpec[];
  fuseBoxes: FuseBox[];
  errorCodes: ErrorCode[];
  commonIssues: CommonIssue[];
  faq: FaqItem[];
}

export interface RoadmapModel {
  brandSlug: string;
  brandName: string;
  modelSlug: string;
  modelName: string;
  years: string;
  rank: number;
  ready: boolean;
}

export interface SearchIndexItem {
  type: 'part' | 'analog' | 'error' | 'fuse' | 'model';
  code: string;
  title: string;
  subtitle: string;
  url: string;
  brandName: string;
  modelName: string;
}
