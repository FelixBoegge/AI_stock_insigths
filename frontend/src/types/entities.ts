export type ChatHistoryObjType = MessageObjType[];

export type MessageObjType = {
  id: string;
  session: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
};

export type ChatSessionObjType = {
  id: string;
  profile: string;
  user: string;
  created_at: Date;
  updated_at: Date;
  title: string;
};

export type CompanyInfo = {
  address1: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  phone: string;
  website: string;
  industry: string;
  industryKey: string;
  industryDisp: string;
  sector: string;
  sectorKey: string;
  sectorDisp: string;
  longBusinessSummary: string;
  fullTimeEmployees: number;
  companyOfficers: {
    maxAge: number;
    name: string;
    age?: number;
    title: string;
    yearBorn?: number;
    fiscalYear: number;
    totalPay: number;
    exercisedValue: number;
    unexercisedValue: number;
  }[];
  auditRisk: number;
  boardRisk: number;
  compensationRisk: number;
  shareHolderRightsRisk: number;
  overallRisk: number;
  governanceEpochDate: number;
  compensationAsOfEpochDate: number;
  irWebsite: string;
  executiveTeam: any[];
  maxAge: number;
  priceHint: number;
  previousClose: number;
  open: number;
  dayLow: number;
  dayHigh: number;
  regularMarketPreviousClose: number;
  regularMarketOpen: number;
  regularMarketDayLow: number;
  regularMarketDayHigh: number;
  dividendRate: number;
  dividendYield: number;
  exDividendDate: number;
  payoutRatio: number;
  fiveYearAvgDividendYield: number;
  beta: number;
  trailingPE: number;
  forwardPE: number;
  volume: number;
  regularMarketVolume: number;
  averageVolume: number;
  averageVolume10days: number;
  averageDailyVolume10Day: number;
  bid: number;
  ask: number;
  bidSize: number;
  askSize: number;
  marketCap: number;
  fiftyTwoWeekLow: number;
  fiftyTwoWeekHigh: number;
  priceToSalesTrailing12Months: number;
  fiftyDayAverage: number;
  twoHundredDayAverage: number;
  trailingAnnualDividendRate: number;
  trailingAnnualDividendYield: number;
  currency: string;
  tradeable: boolean;
  enterpriseValue: number;
  profitMargins: number;
  floatShares: number;
  sharesOutstanding: number;
  sharesShort: number;
  sharesShortPriorMonth: number;
  sharesShortPreviousMonthDate: number;
  dateShortInterest: number;
  sharesPercentSharesOut: number;
  heldPercentInsiders: number;
  heldPercentInstitutions: number;
  shortRatio: number;
  shortPercentOfFloat: number;
  impliedSharesOutstanding: number;
  bookValue: number;
  priceToBook: number;
  lastFiscalYearEnd: number;
  nextFiscalYearEnd: number;
  mostRecentQuarter: number;
  earningsQuarterlyGrowth: number;
  netIncomeToCommon: number;
  trailingEps: number;
  forwardEps: number;
  lastSplitFactor: string;
  lastSplitDate: number;
  enterpriseToRevenue: number;
  enterpriseToEbitda: number;
  fiftyTwoWeekChange: number;
  SandP52WeekChange: number;
  lastDividendValue: number;
  lastDividendDate: number;
  quoteType: string;
  currentPrice: number;
  targetHighPrice: number;
  targetLowPrice: number;
  targetMeanPrice: number;
  targetMedianPrice: number;
  recommendationMean: number;
  recommendationKey: string;
  numberOfAnalystOpinions: number;
  totalCash: number;
  totalCashPerShare: number;
  ebitda: number;
  totalDebt: number;
  quickRatio: number;
  currentRatio: number;
  totalRevenue: number;
  debtToEquity: number;
  revenuePerShare: number;
  returnOnAssets: number;
  returnOnEquity: number;
  grossProfits: number;
  freeCashflow: number;
  operatingCashflow: number;
  earningsGrowth: number;
  revenueGrowth: number;
  grossMargins: number;
  ebitdaMargins: number;
  operatingMargins: number;
  financialCurrency: string;
  symbol: string;
  language: string;
  region: string;
  typeDisp: string;
  quoteSourceName: string;
  triggerable: boolean;
  customPriceAlertConfidence: string;
  hasPrePostMarketData: boolean;
  firstTradeDateMilliseconds: number;
  preMarketChange: number;
  preMarketChangePercent: number;
  preMarketPrice: number;
  regularMarketChange: number;
  regularMarketDayRange: string;
  fullExchangeName: string;
  averageDailyVolume3Month: number;
  fiftyTwoWeekLowChange: number;
  fiftyTwoWeekLowChangePercent: number;
  fiftyTwoWeekRange: string;
  fiftyTwoWeekHighChange: number;
  fiftyTwoWeekHighChangePercent: number;
  fiftyTwoWeekChangePercent: number;
  dividendDate: number;
  earningsTimestamp: number;
  earningsTimestampStart: number;
  earningsTimestampEnd: number;
  earningsCallTimestampStart: number;
  earningsCallTimestampEnd: number;
  isEarningsDateEstimate: boolean;
  epsTrailingTwelveMonths: number;
  epsForward: number;
  epsCurrentYear: number;
  priceEpsCurrentYear: number;
  fiftyDayAverageChange: number;
  fiftyDayAverageChangePercent: number;
  twoHundredDayAverageChange: number;
  twoHundredDayAverageChangePercent: number;
  sourceInterval: number;
  exchangeDataDelayedBy: number;
  exchange: string;
  messageBoardId: string;
  exchangeTimezoneName: string;
  exchangeTimezoneShortName: string;
  gmtOffSetMilliseconds: number;
  market: string;
  displayName: string;
  trailingPegRatio: number;
};

type Thumbnail = {
  originalUrl: string;
  originalWidth: number;
  originalHeight: number;
  caption: string;
  resolutions: {
    url: string;
    width: number;
    height: number;
    tag: string;
  }[];
};

type Provider = {
  displayName: string;
  url: string;
};

type CanonicalUrl = {
  url: string;
  site: string;
  region: string;
  lang: string;
};

type ClickThroughUrl = {
  url: string;
  site: string;
  region: string;
  lang: string;
};

type Metadata = {
  editorsPick: boolean;
};

type Finance = {
  premiumFinance: {
    isPremiumNews: boolean;
    isPremiumFreeNews: boolean;
  };
};

type Content = {
  id: string;
  contentType: string;
  title: string;
  description: string;
  summary: string;
  pubDate: string;
  displayTime: string;
  isHosted: boolean;
  bypassModal: boolean;
  previewUrl: string | null;
  thumbnail: Thumbnail | null;
  provider: Provider;
  canonicalUrl: CanonicalUrl;
  clickThroughUrl: ClickThroughUrl;
  metadata: Metadata;
  finance: Finance;
  storyline: string | null;
};

export type NewsType = {
  id: string;
  content: Content;
};

export type RiskAppetite = "high" | "medium" | "low";

export type TimeHorizon = "short" | "medium" | "long";

export type ProfileObjType = {
  id: string;
  user: string;
  profile_name: string;
  location: string;
  risk_appetite: RiskAppetite;
  investment_time_horizon: TimeHorizon;
  esg_preferences: string;
  stock_types: string;
  created_at: string;
  updated_at: string;
};

export type ProfileFormValues = {
  profile_name: string;
  location: string;
  risk_appetite: RiskAppetite;
  investment_time_horizon: TimeHorizon;
  preferences: string;
  stock_types: string;
};

export type StockObjType = {
  id: string;
  user_id: string;
  name: string;
  short_version: string;
};

export type SupportedStockObjType = {
  symbol: string,
  name: string,
  price: number,
  exchange: string,
  exchangeShortName: string,
  type: string
};

export type PasswordObject = {
  old_password: string,
  new_password: string,
};

export type SettingsObject = {
  message: string,
};
