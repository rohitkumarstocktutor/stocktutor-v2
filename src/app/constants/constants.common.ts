export const ROLES = {
    ADMIN: "ADMIN",
    SUBADMIN: "SUBADMIN",
    USER: "USER",
    SPOC: "SPOC",
    TUTOR: "TUTOR",
  } as const;
  export type ROLES_TYPE = keyof typeof ROLES;
  
  
  export const ACC_REMOVE_STATUS = {
    BY_ADMIN: "BY_ADMIN",
    BY_USER: "BY_USER",
    APPROVED: "APPROVED",
    FALSE: "FALSE"
  } as const
  export type ACC_REMOVE_STATUS = keyof typeof ACC_REMOVE_STATUS;
  
  export const ZOOM_CURRENT_STATUS = {
    ONGOING: "ONGOING",
    ENDED: "ENDED",
    SCHEDULED: "SCHEDULED"
  }
  export type ZOOM_CURRENT_STATUS = keyof typeof ZOOM_CURRENT_STATUS;
  
  
  export const PURCHASE_COURSE_TYPE = {
    COURSE: "COURSE",
    MASTER_CLASS: "MASTER_CLASS"
  }
  export type PURCHASE_COURSE_TYPE = keyof typeof PURCHASE_COURSE_TYPE;
  
  
  
  export const VIRTUAL_TRADING_DELIVERY_TYPE = {
    DELIVERY: "DELIVERY",
    INTERADAY: "INTERADAY"
  
  } as const
  
  export type VIRTUAL_TRADING_DELIVERY_TYPE = keyof typeof VIRTUAL_TRADING_DELIVERY_TYPE;
  
  export const ACTIVITY_TYPE = {
    COURSE: "COURSE",
    MASTER_CLASS: "MASTER_CLASS"
  }
  export type ACTIVITY_TYPE = keyof typeof ACTIVITY_TYPE;
  
  
  export const VIRTUAL_TRADING_ORDER_TRADE_TYPE = {
    MARKET: "Market",
    LIMIT: "Limit",
    STOPLOSSMARKET: "Stoplossmarket",
    STOPLOSSLIMIT: "Stoplossmarketlimit",
    GTT: "gtt"
  }
  
  export type VIRTUAL_TRADING_ORDER_TRADE_TYPE = keyof typeof VIRTUAL_TRADING_ORDER_TRADE_TYPE;
  
  export const VIRTUAL_TRADING_ORDER_TYPE = {
    BUY: "BUY",
    SELL: "SELL"
  
  } as const
  
  export type VIRTUAL_TRADING_ORDER_TYPE = keyof typeof VIRTUAL_TRADING_ORDER_TYPE;