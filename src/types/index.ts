// ==================== AUTH TYPES ====================
export interface AuthUser {
  id: string
  email: string
  name: string
  username: string
  avatarUrl: string | null
  role: "BUYER" | "JASTIPPER" | "ADMIN"
  phone: string | null
  kycStatus: "UNVERIFIED" | "PENDING" | "VERIFIED" | "REJECTED"
  isKycVerified: boolean
  defaultCurrency: string
  jastipperProfile?: JastipperProfileData | null
}

export interface JastipperProfileData {
  id: string
  userId: string
  displayName: string
  bio: string | null
  storeName: string | null
  storeLogo: string | null
  storeBanner: string | null
  baseCity: string
  baseCityLat?: number | null
  baseCityLng?: number | null
  rating: number
  totalOrders: number
  totalCompleted: number
  reviewCount: number
  isVerified: boolean
  isOnline: boolean
  jastipFee: number
  jastipFeeType: string
  minimumOrder: number
  shippingPartners: string[]
  availableDestinations: string[]
  baggageWeight: number | null
  baggageAllowance: number | null
  customsExemptionLimit: number | null
  isInternational: boolean
}

// ==================== CATALOG TYPES ====================
export interface CatalogData {
  id: string
  jastipperId: string
  title: string
  description: string | null
  slug: string
  storeName: string | null
  storeLocation: string | null
  isPublic: boolean
  isShareable: boolean
  viewCount: number
  clickCount: number
  metaTitle: string | null
  metaDescription: string | null
  ogImageUrl: string | null
  jastipper?: JastipperProfileData
  products?: ProductData[]
  createdAt: string
  updatedAt: string
}

export interface ProductData {
  id: string
  catalogId: string
  name: string
  description?: string | null
  slug: string
  sku?: string | null
  barcode?: string | null
  price: number
  currency: string
  jastipFee: number
  images: string[]
  thumbnailUrl?: string | null
  externalUrl?: string | null
  sourceStore?: string | null
  stock: number
  isAvailable: boolean
  weight?: number | null
  weightUnit: string
  category?: string | null
  tags: string[]
  variants?: ProductVariantData[]
}

export interface ProductVariantData {
  id: string
  productId: string
  name: string
  value: string
  price: number | null
  stock: number
  imageUrl?: string | null
  sku: string | null
  isAvailable: boolean
}

// ==================== ORDER TYPES ====================
export type OrderStatusType =
  | "DRAFT"
  | "AWAITING_DP"
  | "DP_PAID"
  | "PROCESSING"
  | "SHIPPED"
  | "DELIVERED"
  | "COMPLETED"
  | "CANCELLED"
  | "REFUNDED"
  | "DISPUTED"

export interface OrderData {
  id: string
  orderNumber: string
  buyerId: string
  status: OrderStatusType
  itemPrice: number
  itemCurrency: string
  jastipFee: number
  adminFee: number
  shippingCost: number
  insuranceCost: number
  taxAmount: number
  customsTax: number
  totalPrice: number
  originalCurrency: string
  exchangeRate: number | null
  dpAmount: number
  dpPercentage: number
  finalAmount: number
  dpPaidAt: string | null
  finalPaidAt: string | null
  escrowStatus: string | null
  shippingMethod: string | null
  shippingCourier: string | null
  trackingNumber: string | null
  isInternational: boolean
  sourceUrl: string | null
  buyerNote: string | null
  items?: OrderItemData[]
  shippingAddress?: ShippingAddressData | null
  createdAt: string
  updatedAt: string
}

export interface OrderItemData {
  id: string
  orderId: string
  productId: string
  productName: string
  productImage: string | null
  variantName: string | null
  variantValue: string | null
  quantity: number
  unitPrice: number
  totalPrice: number
}

export interface ShippingAddressData {
  id: string
  orderId: string
  label: string | null
  recipientName: string
  phone: string
  streetAddress: string
  city: string
  district: string | null
  province: string
  postalCode: string
  country: string
  latitude: number | null
  longitude: number | null
  notes: string | null
}

// ==================== ESCROW TYPES ====================
export interface EscrowTransactionData {
  id: string
  orderId: string
  userId: string
  transactionType: string
  amount: number
  currency: string
  status: string
  receiptImageUrl: string | null
  barcodeScanned: string | null
  aiValidationStatus: string | null
  aiConfidence: number | null
  disbursedAmount: number | null
  disbursedAt: string | null
  description: string | null
  reference: string | null
  createdAt: string
}

// ==================== WALLET TYPES ====================
export interface WalletData {
  id: string
  userId: string
  balance: number
  escrowBalance: number
  pendingBalance: number
  currency: string
  version: number
}

export interface WalletTransactionData {
  id: string
  walletId: string
  userId: string
  transactionType: string
  amount: number
  currency: string
  balanceBefore: number
  balanceAfter: number
  orderId: string | null
  description: string | null
  status: string
  createdAt: string
}

// ==================== CHAT TYPES ====================
export interface ChatRoomData {
  id: string
  orderId: string | null
  isGroup: boolean
  title: string | null
  participants: ChatParticipantData[]
  messages?: ChatMessageData[]
  lastMessage?: ChatMessageData
  createdAt: string
}

export interface ChatParticipantData {
  id: string
  roomId: string
  userId: string
  user: {
    id: string
    name: string
    username: string
    avatarUrl: string | null
  }
  lastReadAt: string | null
  isOnline: boolean
}

export interface ChatMessageData {
  id: string
  roomId: string
  senderId: string
  type: string
  content: string | null
  mediaUrl: string | null
  mediaType: string | null
  mediaDuration: number | null
  isAction: boolean
  actionData: string | null
  actionApproved: boolean | null
  isRead: boolean
  sender: {
    id: string
    name: string
    avatarUrl: string | null
  }
  createdAt: string
}

// ==================== OPEN REQUEST TYPES ====================
export interface OpenRequestData {
  id: string
  buyerId: string
  title: string
  description?: string | null
  productName: string
  productUrl?: string | null
  productImage?: string | null
  estimatedPrice?: number | null
  storeName: string
  storeLocation: string
  storeLat?: number | null
  storeLng?: number | null
  geofenceRadius?: number | null
  deliveryCity: string
  maxBudget?: number | null
  jastipFee?: number | null
  isActive: boolean
  isUrgent: boolean
  expiresAt?: string | null
  matchedJastippers: number
  proposals: number
  backupPreferences?: string | null
  source?: string | null
  buyer?: {
    id: string
    name: string
    username: string
    avatarUrl: string | null
  } | null
  createdAt: string
}

// ==================== NOTIFICATION TYPES ====================
export interface NotificationData {
  id: string
  userId: string
  type: string
  title: string
  body: string | null
  data: string | null
  isRead: boolean
  createdAt: string
}

// ==================== PRICE BREAKDOWN ====================
export interface PriceBreakdown {
  itemBasePrice: number
  jastipFee: number
  adminFee: number
  platformFee: number
  shippingCost: number
  insuranceCost: number
  taxAmount: number
  customsTax: number
  total: number
  currency: string
}