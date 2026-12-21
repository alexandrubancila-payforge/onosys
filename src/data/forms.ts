/**
 * The fields of the site's forms. `placeholder` is an example of an answer: the label above the field stays,
 * because a placeholder is gone once someone types. `missing` is shown under the field when it is left empty;
 * a field without it may stay empty. `wide` takes both columns.
 * `type`: `count` is a whole number (locations), typed with the number keyboard; `long` is a few lines of text.
 */
export type FormField = {
  label: string
  name: string
  autocomplete: string
  placeholder: string
  missing?: string
  type?: 'text' | 'email' | 'tel' | 'count' | 'long'
  wide?: boolean
}

/** Fields asked the same way on several forms. A form changes only what differs, by spreading one of these. */
const FIELD = {
  firstName: { label: 'First name', name: 'firstName', autocomplete: 'given-name', placeholder: 'Jane', missing: 'Enter your first name.' },
  lastName: { label: 'Last name', name: 'lastName', autocomplete: 'family-name', placeholder: 'Smith', missing: 'Enter your last name.' },
  email: { label: 'Email', name: 'email', autocomplete: 'email', placeholder: 'jane@yourbrand.com', missing: 'Enter your work email.', type: 'email' },
  phone: { label: 'Phone number', name: 'phone', autocomplete: 'tel', placeholder: '(555) 123-4567', missing: 'Enter a phone number.', type: 'tel' },
  company: { label: 'Company name', name: 'company', autocomplete: 'organization', placeholder: 'Your restaurant brand', missing: 'Enter your company.' },
  headquartersState: { label: 'Headquarters state', name: 'headquartersState', autocomplete: 'address-level1', placeholder: 'Ohio', missing: 'Enter the state of your headquarters.' },
} satisfies Record<string, FormField>

/** "Schedule a demo". Every field is needed: sales calls back with the brand, its POS and how it takes orders today. */
export const DEMO_FIELDS: FormField[] = [
  FIELD.firstName,
  FIELD.lastName,
  FIELD.email,
  FIELD.phone,
  { ...FIELD.company, missing: 'Enter your restaurant brand.', wide: true },
  { label: 'Current POS', name: 'currentPos', autocomplete: 'off', placeholder: 'Toast, Square, Aloha…', missing: 'Enter the POS you use today.' },
  { label: 'Current online ordering', name: 'currentOrdering', autocomplete: 'off', placeholder: 'Olo, ChowNow, or none yet', missing: 'Enter how you take orders online, or none yet.' },
  FIELD.headquartersState,
]

/** The download form of the two guides: the fields of the live onosys.com's HubSpot form, all needed there too. */
export const GUIDE_FIELDS: FormField[] = [
  FIELD.firstName,
  FIELD.lastName,
  { ...FIELD.email, wide: true },
  FIELD.company,
  { label: 'Job title', name: 'jobTitle', autocomplete: 'organization-title', placeholder: 'Director of digital', missing: 'Enter your job title.' },
  { ...FIELD.headquartersState, wide: true },
]

/** Partner deal registration, step 1: the partner. The live onosys.com's HubSpot form asks for these. */
export const DEAL_PARTNER_FIELDS: FormField[] = [
  FIELD.firstName,
  FIELD.lastName,
  { ...FIELD.company, placeholder: 'Your company', wide: true },
  { ...FIELD.email, placeholder: 'jane@yourcompany.com' },
  FIELD.phone,
]

/**
 * Step 2: the restaurant brand being registered. The live form's second step could not be read without filling
 * in the first, so these fields are a guess at what Onosys needs to check a deal (see "Not real yet").
 */
export const DEAL_BRAND_FIELDS: FormField[] = [
  { label: 'Restaurant brand', name: 'brand', autocomplete: 'off', placeholder: 'The brand you are referring', missing: 'Enter the restaurant brand.', wide: true },
  { label: 'Contact name', name: 'contactName', autocomplete: 'off', placeholder: 'Who you spoke with', missing: 'Enter the name of your contact there.' },
  { label: 'Contact email', name: 'contactEmail', autocomplete: 'off', placeholder: 'name@theirbrand.com', missing: 'Enter your contact’s email.', type: 'email' },
  { label: 'Contact phone', name: 'contactPhone', autocomplete: 'off', placeholder: '(555) 987-6543', missing: 'Enter your contact’s phone number.', type: 'tel' },
  { label: 'Number of locations', name: 'locations', autocomplete: 'off', placeholder: '42', missing: 'Enter how many locations the brand has.', type: 'count' },
  { label: 'Notes (optional)', name: 'notes', autocomplete: 'off', placeholder: 'Where the brand is in its search, and anything we should know.', type: 'long', wide: true },
]
