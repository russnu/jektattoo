import { sanityFetch } from "./live";
import {
  AFTERCARE_QUERY,
  BOOKING_QUERY,
  SERVICES_QUERY,
  STYLE_NAMES_QUERY,
  TESTIMONIALS_QUERY,
} from "./queries";

/** Services, lowest starting price first. */
export async function getServices() {
  const { data } = await sanityFetch({ query: SERVICES_QUERY });
  return data;
}

/** FAQs and the deposit policy for the Booking page. */
export async function getBooking() {
  const { data } = await sanityFetch({ query: BOOKING_QUERY });
  return { faqs: data.faqs, policies: data.policies ?? [] };
}

/** Aftercare stages, oldest document first. */
export async function getAftercare() {
  const { data } = await sanityFetch({ query: AFTERCARE_QUERY });
  return data;
}

/** The three newest testimonials. */
export async function getTestimonials() {
  const { data } = await sanityFetch({ query: TESTIMONIALS_QUERY });
  return data;
}

/** Tattoo style names, A to Z. */
export async function getStyleNames() {
  const { data } = await sanityFetch({ query: STYLE_NAMES_QUERY });
  return data;
}
