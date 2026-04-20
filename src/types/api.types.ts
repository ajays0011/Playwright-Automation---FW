/**
 * API Type Definitions
 * ====================
 * TypeScript interfaces for API request/response structures.
 */

import { Product, Brand } from './product.types';
import { UserDetail } from './user.types';

/** Generic API response wrapper */
export interface ApiResponse {
  responseCode: number;
  message?: string;
}

/** Products list API response */
export interface ProductsListResponse extends ApiResponse {
  products: Product[];
}

/** Brands list API response */
export interface BrandsListResponse extends ApiResponse {
  brands: Brand[];
}

/** User detail API response */
export interface UserDetailResponse extends ApiResponse {
  user: UserDetail;
}

/** Search product API response */
export interface SearchProductResponse extends ApiResponse {
  products: Product[];
}

/** Account creation parameters */
export interface CreateAccountParams {
  name: string;
  email: string;
  password: string;
  title: string;
  birth_date: string;
  birth_month: string;
  birth_year: string;
  firstname: string;
  lastname: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  zipcode: string;
  state: string;
  city: string;
  mobile_number: string;
}

/** Account update uses the same params as creation */
export type UpdateAccountParams = CreateAccountParams;

/** Delete account parameters */
export interface DeleteAccountParams {
  email: string;
  password: string;
}

/** Verify login parameters */
export interface VerifyLoginParams {
  email: string;
  password: string;
}
