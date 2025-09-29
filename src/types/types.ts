
export interface IpreHeader {
    title:string
}

export interface IpreCall {
    title:string
}

export interface NavItem {
    name:string,
    path:string;
}

export interface CategoryData {
    title:string;
    image:string;
}

export type CategoriesData = CategoryData[];

export interface PopularProduct {
    title:string;
    image: string;
    price: string | number;
    id: number;
}

export type PopularProducts = PopularProduct[];

export interface BannerData {
    id: number;
    image: string;
    subtitle?: string | number;
    title: string;
    price: string | number;
};
export type BannersData = BannerData[];

interface LatestNews {
    id: number;
    image: string;
    titleA: string;
    titleB: string;
    titleC: number | string;
    subtitle: string;
}
export type LatestNew = LatestNews[];

interface Testimonial {
     id: number;
    img: string;
    subtitle: string;
    name: string;
    person: string;
}
export type Testimonials = Testimonial[];

interface CompanyLogo{
    image: string;
}
export type CompanyLogos = CompanyLogo[];

interface Instagram{
    image: string;
}
export type InstagramImages = Instagram[];

interface Product {
     id: number;
    img: string;
    images: string[];
    title: string;
    price: number  ;
    quantity: number;
}
export type Products = Product[];

interface SaleProduct {
    id:number;
    image:string;
    title:string;
    price:string | number;
}
export type SaleProducts = SaleProduct[];

export interface CartItem {
    id: number;
    name?: string;
    image?: string;
    price: number;
    quantity: number;
    title?: string;
    star?: number;
}

export interface BillingInfo {
  firstName: string;
  lastName: string;
  companyName?: string;
  streetAddress: string;
  country: string;
  state: string;
  zipCode: string;
  email: string;
  phoneNumber: string;
  orderNotes?: string;
  shipToDifferentAddress?: boolean;

  // Shipping fields (optional)
  shippingFirstName?: string;
  shippingLastName?: string;
  shippingCompanyName?: string;
  shippingStreetAddress?: string;
  shippingCountry?: string;
  shippingState?: string;
  shippingZipCode?: string;
  shippingEmail?: string;
  shippingPhone?: string;
}



export interface CartTotalDisplayProps {
  subtotal: number;
  shippingCost: number;
  couponDiscount: number;
  total: number;
  cartItems: CartItem[];

}

export interface ProductType {
  id: number;
  name: string;
  image: string;
  images?: string[];
  title:string;
  price: number;
  rate: string;
  fixRate?: string;
  star?: number;
  reviewCount?: number;
  sku?: string;
  brandLogo?: string;
  BrandName: string;
  description?: string;
  category?: string;
  tags?: string[];
   quantity?: number;
}




