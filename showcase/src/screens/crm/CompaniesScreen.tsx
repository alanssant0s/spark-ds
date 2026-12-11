import { useMemo, useState } from "react";
import { Card, TextField } from "@ds";
import { Icon } from "@/components/Icon";
import { COMPANIES, COMPANY_CATEGORIES, COMPANY_LOCATIONS, type Company } from "@/data/crm/companies";
import { useClientPagination } from "@/lib/useClientPagination";
import { CompanyCard } from "./parts/CompanyCard";
import { FilterSelect } from "./parts/FilterSelect";
import { FormModal, type FormFieldSpec } from "./parts/FormModal";
import { NumberedPager } from "./parts/NumberedPager";
import { ToneButton } from "./parts/ToneButton";

const CARDS_PER_PAGE = 9;
const US_STATE_SUFFIX = /, [A-Z]{2}$/;

const RATING_OPTIONS = [
  { value: "5", label: "5 Stars" },
  { value: "4", label: "4 Stars & Up" },
  { value: "3", label: "3 Stars & Up" },
  { value: "2", label: "2 Stars & Up" },
  { value: "1", label: "1 Star & Up" },
];

const ADD_FIELDS: readonly FormFieldSpec[] = [
  { id: "name", label: "Company Name", placeholder: "Enter company name" },
  { id: "website", label: "Website", placeholder: "www.example.com" },
  { id: "location", label: "Location", type: "select", placeholder: "Select location", options: COMPANY_LOCATIONS },
  { id: "category", label: "Category", type: "select", placeholder: "Select category", options: COMPANY_CATEGORIES },
];

/** A amostra guarda "Cidade, UF"; "USA" casa com qualquer sufixo de estado, os demais por texto. */
function matchesLocation(company: Company, location: string): boolean {
  if (location === "") return true;
  return location === "USA" ? US_STATE_SUFFIX.test(company.location) : company.location.includes(location);
}

/** Companies: filtros (local, categoria, nota), grade de cartões e paginador circular. */
export default function CompaniesScreen() {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [rating, setRating] = useState("");
  const [adding, setAdding] = useState(false);

  const companies = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return COMPANIES.filter(
      (company) =>
        (needle === "" || company.name.toLowerCase().includes(needle)) &&
        matchesLocation(company, location) &&
        (category === "" || company.industry.toLowerCase().includes(category.toLowerCase())) &&
        (rating === "" || company.rating >= Number(rating)),
    );
  }, [query, location, category, rating]);

  const pagination = useClientPagination(companies, CARDS_PER_PAGE);

  return (
    <>
      <Card className="mb-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <TextField
            size="sm"
            type="search"
            value={query}
            placeholder="Search company name..."
            aria-label="Search company name"
            leading={<Icon name="tabler:search" className="size-4" />}
            className="w-full sm:w-64"
            onChange={(event) => {
              setQuery(event.target.value);
              pagination.setPage(1);
            }}
          />
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-ds-text text-ds-caption-strong font-semibold">Filter By:</span>
            <FilterSelect icon="tabler:map-pin" placeholder="Location" options={COMPANY_LOCATIONS} value={location} onChange={setLocation} className="w-45.25" />
            <FilterSelect icon="tabler:briefcase" placeholder="Category" options={COMPANY_CATEGORIES} value={category} onChange={setCategory} className="w-38.5" />
            <FilterSelect icon="tabler:star" placeholder="Rating" options={RATING_OPTIONS} value={rating} onChange={setRating} className="w-39.75" />
            <ToneButton tone="primary" onClick={() => setAdding(true)}>
            <Icon name="tabler:plus" />
            Add
          </ToneButton>
          </div>
        </div>
      </Card>
      <div className="mb-5 grid grid-cols-1 items-start gap-5 md:grid-cols-2 lg:grid-cols-3">
        {pagination.pageRows.map((company) => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>
      <NumberedPager variant="rounded" className="justify-center" page={pagination.page} totalPages={pagination.totalPages} onPageChange={pagination.setPage} />
      <FormModal open={adding} title="Add Company" fields={ADD_FIELDS} submitLabel="Add Company" onClose={() => setAdding(false)} />
    </>
  );
}
