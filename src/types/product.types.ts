/**
 * Product Type Definitions
 * ========================
 * TypeScript interfaces for product, cart, and payment data structures.
 */

/** Product from API/UI */
export interface Product {
  id: number;
  name: string;
  price: string;
  brand: string;
  category: {
    usertype: { usertype: string };
    category: string;
  };
}

/** Brand from API */
export interface Brand {
  id: number;
  brand: string;
}

/** Cart item displayed on the cart page */
export interface CartItem {
  id: string;
  name: string;
  price: string;
  quantity: string;
  total: string;
}

/** Payment card information for checkout */
export interface PaymentInfo {
  nameOnCard: string;
  cardNumber: string;
  cvc: string;
  expiryMonth: string;
  expiryYear: string;
}

/** Contact form submission data */
export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/** Product detail page information */
export interface ProductDetail {
  name: string;
  category: string;
  price: string;
  availability: string;
  condition: string;
  brand: string;
}

/** Review data for product review form */
export interface ReviewData {
  name: string;
  email: string;
  review: string;
}
