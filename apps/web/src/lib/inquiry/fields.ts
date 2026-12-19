export const MAX_PHOTOS = 4;
export const MAX_PHOTO_BYTES = 768 * 1024;

/** Hidden from people. Only spam bots fill it in. */
export const TRAP_FIELD = "kt_extra";

/** Every text field, with the most characters it accepts. */
export const limits = {
  name: 100,
  email: 254,
  phone: 40,
  instagram: 100,
  idea: 3000,
  placement: 100,
  size: 100,
  style: 100,
  budget: 100,
  dates: 300,
  message: 3000,
} as const;

export type FieldName = keyof typeof limits;
export type InquiryFields = Record<FieldName, string>;
export type InquiryErrors = Partial<
  Record<FieldName | "adult" | "consent" | "photos", string>
>;

/** Required fields, with what to say when one is empty. */
const required: Partial<Record<FieldName, string>> = {
  name: "Enter your name.",
  email: "Enter an email address the artist can reply to.",
  idea: "Describe your idea.",
  placement: "Say where on your body it will go.",
  size: "Give a rough size.",
};

const fieldNames = Object.keys(limits) as FieldName[];
const emailPattern = /^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/;

/** Checks an inquiry. The browser and the server both use this. */
export function validateInquiry(form: FormData) {
  const errors: InquiryErrors = {};
  const fields = {} as InquiryFields;

  for (const name of fieldNames) {
    const value = readText(form, name);
    fields[name] = value;

    if (!value && required[name]) {
      errors[name] = required[name];
    } else if (value.length > limits[name]) {
      errors[name] = `Shorten this to ${limits[name]} characters.`;
    }
  }

  if (!errors.email && !emailPattern.test(fields.email)) {
    errors.email = required.email;
  }
  if (!form.get("adult")) {
    errors.adult = "Confirm that you are 18 or older.";
  }
  if (!form.get("consent")) {
    errors.consent = "Agree to this so the artist can use your details.";
  }

  return { fields, errors };
}

/** Only the two long fields keep their line breaks. */
function readText(form: FormData, name: FieldName) {
  const value = form.get(name);
  if (typeof value !== "string") return "";

  return name === "idea" || name === "message"
    ? value.replace(/\r\n?/g, "\n").trim()
    : value.replace(/\s+/g, " ").trim();
}
