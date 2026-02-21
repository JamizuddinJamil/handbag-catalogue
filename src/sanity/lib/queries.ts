import { defineQuery } from "next-sanity";

// This query gets all products and expands the image URL
export const ALL_PRODUCTS_QUERY = defineQuery(`*[_type == "product"]{
  _id,
  name,
  "slug": slug.current,
  price,
  "imageUrl": image.asset->url,
  category,
  description
}`);