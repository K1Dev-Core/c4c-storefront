var e = `#graphql
  fragment Image on Image {
    url
    altText
    width
    height
  }
`,
  t = `#graphql
  fragment ProductVariantFragment on ProductVariant {
    id
    title
    availableForSale
    selectedOptions {
      name
      value
    }
    image {
      id
      url
      altText
      width
      height
    }
    price {
      amount
      currencyCode
    }
    product {
      id
      handle
      title
      vendor
      tags
    }
    compareAtPrice {
      amount
      currencyCode
    }
  }
`;
`${t}`;
export { t as n, e as t };
