import { defineQuery } from "groq";

// Image projection: asset id + metadata for sizing and the blur placeholder.
const IMAGE = /* groq */ `{
  alt,
  crop,
  hotspot,
  asset->{ _id, metadata { lqip, dimensions { width, height } } }
}`;

// A post may lack an address, date, photo or summary (Studio only warns); with neither title nor text it stays hidden.
const PUBLISHED = /* groq */ `(defined(title) || count(body) > 0) && (!defined(publishedAt) || publishedAt <= now())`;

// Two-language fields come back as { tr, en }; the site picks the visitor's language.
export const SETTINGS_QUERY = defineQuery(`*[_id == "siteSettings"][0]{
  title,
  siteDescription { tr, en },
  ogImage${IMAGE},
  homeHeadline { tr, en },
  homeIntro { tr, en },
  heroImage${IMAGE},
  aboutImage${IMAGE},
  aboutIntro { tr, en },
  whatsapp,
  phoneDisplay,
  email,
  location,
  instagramUrl,
  facebookUrl,
  linkedinUrl,
  tiktokUrl,
  youtubeUrl,
  xUrl,
  doktorTakvimiUrl,
  address { venue, street, postalCode, district, city },
  mapsUrl,
  privacyNotice { tr, en },
  privacyPolicy { tr, en },
  cookiePolicy { tr, en },
  faqs {
    tr[]{ _key, question, answer },
    en[]{ _key, question, answer }
  }
}`);

const OFFERING_TEXT = /* groq */ `{
  title,
  summary,
  intro,
  audience,
  included,
  preparation,
  focus { title, lead, points[]{ term, detail }, note },
  faqs[]{ question, answer },
  need,
  imageAlt,
  seoTitle,
  seoDescription
}`;

/** Text, order and home page selection for the fixed specialties and services. */
// Built-in pages carry an offeringId; pages added in Studio carry their own addresses and photo.
export const OFFERINGS_QUERY = defineQuery(`*[_type == "offering"]{
  _id,
  offeringId,
  kind,
  "slug": slug.current,
  "enSlug": enSlug.current,
  image${IMAGE},
  featured,
  order,
  tr${OFFERING_TEXT},
  en${OFFERING_TEXT}
}`);

export const POSTS_QUERY = defineQuery(`*[_type == "post" && ${PUBLISHED}]
  | order(coalesce(publishedAt, _createdAt) desc) {
    _id,
    title,
    "slug": slug.current,
    excerpt,
    publishedAt,
    coverImage${IMAGE}
  }`);

export const POST_QUERY =
  defineQuery(`*[_type == "post" && (slug.current == $slug || (!defined(slug.current) && string::startsWith(_id, $key))) && ${PUBLISHED}][0]{
  _id,
  title,
  "slug": slug.current,
  excerpt,
  publishedAt,
  _updatedAt,
  coverImage${IMAGE},
  body[]{ ..., _type == "image" => ${IMAGE} },
  seo { title, description, image${IMAGE} },
  "related": *[_type == "post" && _id != ^._id && ${PUBLISHED}]
    | order(coalesce(publishedAt, _createdAt) desc)[0...3] {
      _id,
      title,
      "slug": slug.current,
      publishedAt
    }
}`);

export const PARTNERS_QUERY = defineQuery(`*[_type == "partner" && defined(name)]
  | order(order asc, name asc) {
    _id,
    name,
    category,
    categoryEn,
    area,
    instagram,
    logo${IMAGE}
  }`);

export const SITEMAP_QUERY = defineQuery(`{
  "posts": *[_type == "post" && ${PUBLISHED}]{ _id, title, "slug": slug.current, _updatedAt }
}`);

export const TESTIMONIALS_QUERY = defineQuery(`*[_type == "testimonial" && consent == true && defined(quote)]
  | order(order asc, _createdAt desc) {
    _id,
    name,
    context,
    contextEn,
    quote,
    quoteEn
  }`);
