export type ChatHistoryObjType = {
  session_id: string;
  messages: MessageObjType[];
};

export type MessageObjType = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
};

export type ChatSessionObjType = {
  session_id: string;
  created_at: Date;
  updated_at: Date;
};

export type RiskAppetite =
  | "Conservative"
  | "Moderate"
  | "Aggressive"
  | "Very Aggressive";
export type TimeHorizon = "Short-term" | "Medium-term" | "Long-term";

export type ProfileObjType = {
  id: string;
  user_id: string;
  profile_name: string;
  location: string;
  risk_appetite: RiskAppetite;
  investment_time_horizon: TimeHorizon;
  preferences: string;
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
