import { CRM_CONTACTS } from "@/data/crm/contacts";
import { CardGridPager } from "./parts/CardGridPager";
import { ContactCard } from "./parts/ContactCard";

/** Contacts: grade de cartões do CRM com paginador circular. */
export default function ContactsScreen() {
  return (
    <>
      <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {CRM_CONTACTS.map((contact) => (
          <ContactCard key={contact.id} contact={contact} />
        ))}
      </div>
      <CardGridPager />
    </>
  );
}
