/**
 * User Type Definitions
 * =====================
 * TypeScript interfaces for user-related data structures
 * used across registration, login, and account management.
 */

/** Full user registration form data */
export interface UserRegistration {
  name: string;
  email: string;
  password: string;
  title: 'Mr' | 'Mrs' | 'Miss';
  birthDay: string;
  birthMonth: string;
  birthYear: string;
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

/** Login credentials */
export interface LoginCredentials {
  email: string;
  password: string;
}

/** User detail returned by API */
export interface UserDetail {
  id: number;
  name: string;
  email: string;
  title: string;
  birth_day: string;
  birth_month: string;
  birth_year: string;
  first_name: string;
  last_name: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
}

/** Address information for checkout verification */
export interface AddressInfo {
  fullName: string;
  company?: string;
  address1: string;
  address2?: string;
  cityStateZip: string;
  country: string;
  phone: string;
}
