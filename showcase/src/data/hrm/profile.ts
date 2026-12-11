export type ProfileFact = {
  icon: string;
  /** Texto antes do valor, ex.: "Studied at". */
  prefix: string;
  value: string;
  /** Quando presente, o valor vira link `mailto:`. */
  href?: string;
};

export type ProfileField = { label: string; value: string };

export type ProfileSection = { title: string; fields: ProfileField[] };

export const PROFILE_HEADER = {
  name: "Miguel Alves",
  role: "Senior Developer",
  badge: "Team Lead",
} as const;

export const PROFILE_FACTS: ProfileFact[] = [
  { icon: "tabler:school", prefix: "Studied at", value: "University of British Columbia" },
  { icon: "tabler:map-pin", prefix: "Lives in", value: "Vancouver, Canada" },
  { icon: "tabler:users", prefix: "Works in", value: "Finance & Accounting Department" },
  { icon: "tabler:mail", prefix: "Email", value: "emp2045@company.com", href: "mailto:emp2045@company.com" },
  { icon: "tabler:link", prefix: "Employee ID", value: "EMP-2045" },
  { icon: "tabler:world", prefix: "Languages", value: "English, French" },
];

export const PROFILE_ABOUT = {
  name: "Fabio Duarte",
  position: "Project Manager",
  intro:
    "with over 6 years of experience in managing cross-functional teams and delivering projects on time and within budget. Alex specializes in planning, process optimization, and team leadership across multiple domains.",
  closing:
    "Known for strong communication and organizational skills, Alex has successfully led various digital transformation initiatives and implemented efficient workflows that improved team productivity. In free time, Alex enjoys learning new technologies and mentoring young professionals.",
} as const;

export const PROFILE_SECTIONS: ProfileSection[] = [
  {
    title: "Basic Information",
    fields: [
      { label: "Phone", value: "+1 312 555 9482" },
      { label: "Email", value: "fabio.duarte@example.com" },
      { label: "Gender", value: "Male" },
      { label: "Birthday", value: "15th March 1988" },
      { label: "Address", value: "742 Evergreen Terrace, Chicago" },
      { label: "Nationality", value: "American" },
      { label: "Blood Group", value: "A+ve" },
      { label: "Shift", value: "Day Shift" },
    ],
  },
  {
    title: "Emergency Contact Details",
    fields: [
      { label: "Contact Name", value: "Lia Neri" },
      { label: "Relationship", value: "Spouse" },
      { label: "Phone", value: "+1 312 555 7854" },
      { label: "Alternate Phone", value: "+1 312 555 9685" },
      { label: "Email", value: "lia.neri@example.com" },
      { label: "Address", value: "742 Evergreen Terrace, Chicago" },
    ],
  },
  {
    title: "Financial Details",
    fields: [
      { label: "Bank Name", value: "Bank of America" },
      { label: "Account Number", value: "**** **** **** 9845" },
      { label: "IFSC / SWIFT Code", value: "BOFAUS3NXXX" },
      { label: "Branch", value: "Downtown Chicago Branch" },
      { label: "PAN / Tax ID", value: "TXN-9823645" },
      { label: "Salary (Monthly)", value: "USD $6,500" },
      { label: "Payment Mode", value: "Bank Transfer" },
      { label: "PF Number", value: "PF-20458-CH" },
      { label: "ESI Number", value: "ESI-985721" },
    ],
  },
];
