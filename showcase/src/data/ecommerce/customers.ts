export type CustomerRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  /** Código ISO-3166 alpha-2, usado para a bandeira. */
  countryCode: string;
  joined: { date: string; time: string };
  orders: number;
  totalSpends: number;
};

export const CUSTOMERS: CustomerRow[] = [
  { id: "c-1", name: "Gabi Neri", email: "carlos@techlaunch.mx", phone: "+1 (415) 992-3412", country: "United States", countryCode: "US", joined: { date: "2 Feb, 2024", time: "08:34 AM" }, orders: 58, totalSpends: 198.25 },
  { id: "c-2", name: "Nina Alves", email: "nina.alves@eurotech.fr", phone: "+33 6 12 34 56 78", country: "France", countryCode: "FR", joined: { date: "15 Mar, 2024", time: "10:22 AM" }, orders: 42, totalSpends: 245.8 },
  { id: "c-3", name: "Otto Pacheco", email: "otto.pacheco@techjapan.co.jp", phone: "+81 90-1234-5678", country: "Japan", countryCode: "JP", joined: { date: "28 Jan, 2024", time: "03:15 PM" }, orders: 75, totalSpends: 320.5 },
  { id: "c-4", name: "Tomas Pacheco", email: "tomas.pacheco@britinnovate.uk", phone: "+44 7700 900123", country: "United Kingdom", countryCode: "GB", joined: { date: "10 Apr, 2024", time: "09:47 AM" }, orders: 29, totalSpends: 175.3 },
  { id: "c-5", name: "Katia Neri", email: "katia.neri@techdeutsch.de", phone: "+49 151 23456789", country: "Germany", countryCode: "DE", joined: { date: "20 Feb, 2024", time: "02:10 PM" }, orders: 63, totalSpends: 280.75 },
  { id: "c-6", name: "Yara Alves", email: "yara.alves@italiatech.it", phone: "+39 333 4567890", country: "Italy", countryCode: "IT", joined: { date: "5 Mar, 2024", time: "11:25 AM" }, orders: 51, totalSpends: 210.4 },
  { id: "c-7", name: "Theo Pacheco", email: "theo.pacheco@latamtech.ar", phone: "+54 9 11 2345 6789", country: "Argentina", countryCode: "AR", joined: { date: "18 Apr, 2024", time: "04:50 PM" }, orders: 37, totalSpends: 190.2 },
  { id: "c-8", name: "Gael Duarte", email: "gael.duarte@indotech.in", phone: "+91 98765 43210", country: "India", countryCode: "IN", joined: { date: "10 Jan, 2024", time: "06:30 AM" }, orders: 82, totalSpends: 350.9 },
  { id: "c-9", name: "Tais Neri", email: "tais.neri@ausinnovate.au", phone: "+61 400 123 456", country: "Australia", countryCode: "AU", joined: { date: "25 Mar, 2024", time: "01:15 PM" }, orders: 45, totalSpends: 230.65 },
  { id: "c-10", name: "Iris Pacheco", email: "iris.pacheco@rus-tech.ru", phone: "+7 912 345 67 89", country: "Russia", countryCode: "RU", joined: { date: "8 Feb, 2024", time: "07:40 AM" }, orders: 68, totalSpends: 295.15 },
];
