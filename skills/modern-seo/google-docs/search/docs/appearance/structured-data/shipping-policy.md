---
source: https://developers.google.com/search/docs/appearance/structured-data/shipping-policy
updated: 2026-09-08
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 41 How to add structured data
- 63 Examples
- 242 Guidelines
  - 250 Technical guidelines
- 255 Structured data type definitions
  - 259 `ShippingService` (nested under `Organization` using the `hasShippingService` property)
    - 335 `ServicePeriod` (for handling times)
    - 384 `QuantitativeValue` (for shipping handling times)
  - 414 `ShippingConditions` (nested under `ShippingService` using the `shippingConditions` property)
    - 476 `DefinedRegion`
    - 504 `ServicePeriod` (for transit times)
    - 546 `QuantitativeValue` (for shipping transit times)
    - 576 `QuantitativeValue` (in the context of shipping packing dimensions)
    - 606 `MonetaryAmount` (in the context of shipping conditions)
    - 630 `MonetaryAmount` (in the context of shipping rate)
    - 654 `ShippingRateSettings` (in the context of shipping rate)
    - 675 `OpeningHoursSpecification` (in the context of seasonal shipping overrides)
- 693 Alternative approach to configuring shipping settings with Google
  - 697 Combining multiple shipping configurations
- 708 Troubleshooting
<!-- end of contents -->

# Merchant shipping policy (`ShippingService`) structured data {#merchant-shipping-policy-shippingservice-structured-data}

![shopping knowledge panel with shipping information in search results](https://developers.google.com/static/search/docs/images/shipping-policy.png)

Many merchants have shipping policies that outline the process of shipping purchased products for customers. When you add `ShippingService` structured data to your site, Google Search can use this information to display shipping information alongside your products and in knowledge panels in Search results. `ShippingService` lets you specify details such as shipping costs and delivery times depending on product characteristics such as product weight, dimensions, or delivery location.

A standard shipping policy for your business that applies to most or all products you sell can be specified using the `ShippingService` structured data type nested under the `Organization` structured data type using the `hasShippingService` property.

> [!NOTE]
> If you need to override your standard shipping policy for a specific product, specify one or more instances of the `OfferShippingDetails` type, which is nested under the `Offer` type using the `shippingDetails` property. For more information on shipping policies for individual products, refer to the [Merchant listing](merchant-listing.md) documentation. Shipping policies for individual products specified under `Offer` support a more limited set of properties than those described here for shipping policies specified under `Organization`.

## How to add structured data {#add-structured-data}

Structured data is a standardized format for providing information about a page and classifying the page content. If you're new to structured data, you can learn more about [how structured data works](intro-structured-data.md).

Here's an overview of how to build, test, and release structured data.

1. Add the [required properties](#structured-data-type-definitions). Based on the format you're using, learn where to [insert structured data on the page](intro-structured-data.md#format-placement).

   > [!NOTE]
   > **Using a CMS?** It may be easier to use a plugin that's integrated into your CMS.<br>**Using JavaScript?** Learn how to [generate structured data with JavaScript](generate-structured-data-with-javascript.md).

2. Follow the [guidelines](#guidelines).

3. Validate your code using the [Rich Results Test](https://search.google.com/test/rich-results) and fix any critical errors. Consider also fixing any non-critical issues that may be flagged in the tool, as they can help improve the quality of your structured data (however, this isn't necessary to be eligible for rich results).

4. Deploy a few pages that include your structured data and use the [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) to test how Google sees the page. Be sure that your page is accessible to Google and not blocked by a robots.txt file, the `noindex` tag, or login requirements. If the page looks okay, you can [ask Google to recrawl your URLs](../../crawling-indexing/ask-google-to-recrawl.md).

   > [!NOTE]
   > **Note**: Allow time for re-crawling and re-indexing. Remember that it may take several days after publishing a page for Google to find and crawl it.

5. To keep Google informed of future changes, we recommend that you [submit a sitemap](../../crawling-indexing/sitemaps/build-sitemap.md). You can automate this with the [Search Console Sitemap API](https://developers.google.com/webmaster-tools/v1/sitemaps).

## Examples {#examples}

This example shows for the US and Canada there is free 2-day shipping for orders over $29.99, otherwise 3-day shipping for $3.49. For Mexico, there is no shipping for orders under $50, otherwise there is 4-day shipping with a 10% shipping cost.

```
  <html>
  <head>
    <title>Our shipping policy</title>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "https://schema.org/Organization",
        "hasShippingService": {
            "@type": "ShippingService",
            "@id": "#us_ca_mx_standard_shipping",
            "name": "Standard shipping policies for US, Canada and Mexico",
            "description": "US and Canada: Free 2-day shipping for orders over $29.99,
                            otherwise 3-day shipping for $3.49.
                            Mexico: No shipping to Mexico for orders under $50,
                            otherwise 10% shipping cost and 4-day shipping.",
            "fulfillmentType": "FulfillmentTypeDelivery",
            "handlingTime": {
              "@type": "ServicePeriod",
              "cutoffTime": "14:30:00-07:00",
              "duration": {
                "@type": "QuantitativeValue",
                "minValue": 0,
                "maxValue": 1,
                "unitCode": "DAY"
              },
              "businessDays": [
                "Monday",
                "Tuesday",
                "Wednesday",
                "Thursday",
                "Friday"
              ]
            },
            "shippingConditions": [
              {
                "@type": "ShippingConditions",
                "shippingDestination": [
                  {
                    "@type": "DefinedRegion",
                    "addressCountry": "US"
                  },
                  {
                    "@type": "DefinedRegion",
                    "addressCountry": "CA"
                  }
                ],
                "orderValue": {
                  "@type": "MonetaryAmount",
                  "minValue": 0,
                  "maxValue": 29.99,
                  "currency": "USD"
                },
                "shippingRate": {
                  "@type": "MonetaryAmount",
                  "value": 3.49,
                  "currency": "USD"
                },
                "transitTime": {
                  "@type": "ServicePeriod",
                  "duration": {
                    "@type": "QuantitativeValue",
                    "minValue": 1,
                    "maxValue": 2,
                    "unitCode": "DAY"
                  },
                  "businessDays": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                  ]
                }
              },
              {
                "@type": "ShippingConditions",
                "shippingDestination": [
                  {
                    "@type": "DefinedRegion",
                    "addressCountry": "US"
                  },
                  {
                    "@type": "DefinedRegion",
                    "addressCountry": "CA"
                  }
                ],
                "orderValue": {
                  "@type": "MonetaryAmount",
                  "minValue": 30,
                  "currency": "USD"
                },
                "shippingRate": {
                  "@type": "MonetaryAmount",
                  "value": 0,
                  "currency": "USD"
                },
                "transitTime": {
                  "@type": "ServicePeriod",
                  "duration": {
                    "@type": "QuantitativeValue",
                    "minValue": 1,
                    "maxValue": 1,
                    "unitCode": "DAY"
                  },
                  "businessDays": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                  ]
                }
              },
              {
                "@type": "ShippingConditions",
                "shippingDestination": {
                  "@type": "DefinedRegion",
                  "addressCountry": "MX"
                },
                "orderValue": {
                  "@type": "MonetaryAmount",
                  "minValue": 0,
                  "maxValue": 49.99,
                  "currency": "USD"
                },
                "doesNotShip": true
              },
              {
                "@type": "ShippingConditions",
                "shippingDestination": {
                  "@type": "DefinedRegion",
                  "addressCountry": "MX"
                },
                "orderValue": {
                  "@type": "MonetaryAmount",
                  "minValue": 50,
                  "currency": "USD"
                },
                "shippingRate": {
                  "@type": "ShippingRateSettings",
                  "orderPercentage": 0.10
                },
                "transitTime": {
                  "@type": "ServicePeriod",
                  "duration": {
                    "@type": "QuantitativeValue",
                    "minValue": 2,
                    "maxValue": 3,
                    "unitCode": "DAY"
                  },
                  "businessDays": [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                    "Saturday"
                  ]
                }
              }
           ]
        }
        // Other Organization-level properties
        // ...
    }
    </script>
  </head>
  <body>
  </body>
</html>
```

## Guidelines {#guidelines}

For your shipping policy markup to be eligible for usage in Google Search, you must follow these guidelines:

- [General structured data guidelines](sd-policies.md)
- [Search Essentials](../../essentials.md)
- [Technical guidelines](#technical-guidelines)

### Technical guidelines {#technical-guidelines}

- We recommend placing shipping policy information on a single page on your site that describes the shipping policy of your business. You don't need to include it on every page of your site. Include the `ShippingService` structured data type under the `Organization` structured data type. For more information, see [Organization markup](organization.md).
- If you have a non-standard shipping policy for a specific product, specify the `OfferShippingDetails` structured data type directly under the `Offer` structured data type. Note that the properties supported for offer-level shipping policies are a subset of the properties supported for organization-level shipping policies. See [merchant listing markup](merchant-listing.md) for the subset of properties that are supported for product-level shipping policies.

## Structured data type definitions {#structured-data-type-definitions}

You must include the required properties for your structured data to be eligible for usage in Google Search. You can also include recommended properties to add more information about your shipping policies, which could provide a better user experience.

### `ShippingService` (nested under `Organization` using the `hasShippingService` property) {#merchant-shipping-policy-properties}

Use the following properties to describe the standard shipping services for your business.

Required properties

- `shippingConditions`

  [`ShippingConditions`](https://schema.org/ShippingConditions)

  Specify the shipping cost and/or delivery times that apply for a particular set of conditions, for example, a product weight range, product dimensions, order value, or delivery location. A `ShippingService` can have multiple `shippingConditions`. If more than one `ShippingConditions` applies to a product, we'll use the lowest shipping cost for the product for the given situation and display that rate and the associated shipping speed to customers. If the shipping cost is the same, we'll use the shipping information with the fastest shipping speed.

Recommended properties

- `name`

  [`Text`](https://schema.org/Text)

  A unique name for your shipping service, if applicable. For example, "Standard Shipping".

- `description`

  [`Text`](https://schema.org/Text)

  A description of your shipping service, if applicable. This is typically more comprehensive than the name.

- `fulfillmentType`

  [`FulfillmentTypeEnumeration`](https://schema.org/FulfillmentTypeEnumeration)

  How the product is delivered to the customer for this shipping service, if applicable.

  - `https://schema.org/FulfillmentTypeDelivery`: This service ships the product to the customer's address (this is the default if this property is not specified).
  - `https://schema.org/FulfillmentTypeCollectionPoint`: The product is shipped to a collection point for customer pickup.

- `handlingTime`

  [`ServicePeriod`](https://schema.org/ServicePeriod)

  Optional information about handling times (for example, in a warehouse) after receiving an order, if applicable.

  See also the list of [`ServicePeriod`](#shipping-service-handling-time-properties) properties under the `ShippingService` type supported by Google.

- `validForMemberTier`

  [`MemberProgramTier`](https://schema.org/MemberProgramTier)

  The loyalty program and tier that this shipping service is valid for, if applicable. You can specify multiple member tiers if the shipping settings are the same for all of the tiers.

  If you use the `validForMemberTier` property to designate member shipping benefits, you must also provide at least one regular (non-member) shipping service.

  The loyalty programs and tiers that you offer for your business can either be defined in your Merchant Center account or using the `MemberProgram` structured data type nested under `Organization` structured data on a separate page that defines your organization's administrative details and policies. See [loyalty program markup](loyalty-program.md) for information on how to define the member programs and tiers for your organization.

  Here's an example of the `validForMemberTier` property referencing a member program (member-plus) and tier (silver) defined in Merchant Center:

  ```
  "validForMemberTier": {
    "@type": "MemberProgramTier",
    "name": "silver",
    "isTierOf": {
      "@type": "MemberProgram",
      "name": "member-plus"
    }
  }
  ```

  Here's an example of the `validForMemberTier` property referencing `MemberProgramTier` structured data nested under `MemberProgram` structured data, which is in turn nested under a `Organization` structured data type on a separate page. The `MemberProgramTier` instance is identified by the `@id` property specifying the unique resource identifier (URI) of its definition: `https://www.example.com/com/member-plus#tier_silver`:

  ```
  "validForMemberTier": {
    "@id": "https://www.example.com/com/member-plus#tier_silver"
  }
  ```

  > This property is still in beta. Off-page `MemberProgramTier` structured data might not show up in Google Search right away.

#### `ServicePeriod` (for handling times) {#shipping-service-handling-time-properties}

> [!NOTE]
> The `ServicePeriod` type is also used to specify transit times. When specifying transit times, the `cutoffTime` property is not used. For more information, see [`ServicePeriod` for transit times](#shipping-service-transit-time-properties).

To specify shipping handling times, use the `ServicePeriod` type.

Here's an example of a `ServicePeriod` type where orders are processed Monday through Friday, with a cutoff time of 10:30 PM Eastern Standard Time. The duration of the handling time is between 0 and 2 days (where a handling time of 0 means orders are processed the same day if received before the cutoff time).

```
"handlingTime": {
  "@type": "ServicePeriod",
  "businessDays": [
    "https://schema.org/Monday",
    "https://schema.org/Tuesday",
    "https://schema.org/Wednesday",
    "https://schema.org/Thursday",
    "https://schema.org/Friday"
  ],
  "cutoffTime": "22:30:00-05:00",
  "duration": {
    "@type": "QuantitativeValue",
    "minValue": 0,
    "maxValue": 2,
    "unitCode": "DAY"
  }
}
```

Recommended properties

- `businessDays`

  [`DayOfWeek`](https://schema.org/DayOfWeek)

  The days of the week when received orders are processed, if applicable.

- `cutoffTime`

  [`Time`](https://schema.org/Time)

  The time after which orders received on a day are not processed that same day, if applicable. For orders processed after cutoff time, one day gets added to the delivery time estimate. The time is indicated using the ISO-8601 time format, for example "23:30:00-05:00" represents 6:30 pm Eastern Standard Time (EST) which is 5 hours behind Coordinated Universal Time (UTC).

- `duration`

  [`QuantitativeValue`](https://schema.org/QuantitativeValue)

  The delay between the receipt of an order and the goods leaving the warehouse, if applicable.

#### `QuantitativeValue` (for shipping handling times) {#handling-time-quantitative-value-properties}

Use the `QuantitativeValue` type to represent minimum and maximum order handling times. You must provide either `value` (for a fixed handling time) or `maxValue` (for an upper bound for handling time) together with the `unitCode`. `minValue` can optionally be provided to specify a lower bound for handling time.

Recommended properties

- `maxValue`

  [`Number`](https://schema.org/Number)

  The maximum number of days. The value must be a non-negative, whole number.

- `minValue`

  [`Number`](https://schema.org/Number)

  The minimum number of days, if applicable. The value must be a non-negative, whole number.

- `unitCode`

  [`Text`](https://schema.org/Text)

  The units of the minimum/maximum values. The value must be `DAY` or `d`.

- `value`

  [`Number`](https://schema.org/Number)

  The exact number of handling days, if known. The value must be a non-negative, whole number. If provided, `minValue` and `maxValue` must not be specified.

### `ShippingConditions` (nested under `ShippingService` using the `shippingConditions` property) {#merchant-shipping-conditions-properties}

Use the following properties to describe the conditions and associated costs and transit times for a shipping service.

If no shipping destination is specified, the shipping conditions are applicable to all shipping destinations worldwide.

Recommended properties

- `doesNotShip`

  [`Boolean`](https://schema.org/Boolean)

  If applicable, set this to `true` if shipping from a location in the specified `shippingOrigin` to a location in the specified `shippingDestination` isn't available for orders with the specified combination of `weight`, `numItems`, and `orderValue` conditions.

- `numItems`

  [`QuantitativeValue`](https://schema.org/QuantitativeValue)

  The range of the number of products in the order for this shipping conditions object, if applicable. See also the list of [`QuantitativeValue`](#shipping-quantitative-value-properties) properties related to the `ShippingConditions` type supported by Google.

- `orderValue`

  [`MonetaryAmount`](https://schema.org/MonetaryAmount)

  The range of the cost of the order for this shipping conditions object, if applicable. See also the list of [`MonetaryAmount`](#shipping-conditions-monetary-amount-properties) properties related to the `ShippingConditions` type supported by Google.

- `shippingDestination`

  [`DefinedRegion`](https://schema.org/DefinedRegion)

  Indicates shipping destination, if applicable. See the list of [`DefinedRegion`](#defined-region-properties) properties under the `shippingDestination` property supported by Google.

- `shippingOrigin`

  [`DefinedRegion`](https://schema.org/DefinedRegion)

  Indicates shipping origin, if applicable. See the list of [`DefinedRegion`](#defined-region-properties) properties under the `shippingOrigin` property supported by Google.

- `seasonalOverride`

  [`OpeningHoursSpecification`](https://schema.org/OpeningHoursSpecification)

  If applicable, use this property to specify a limited time period for which this shipping conditions object is valid. See also the list of [`OpeningHoursSpecification`](shipping-policy.md) properties supported for the `ShippingConditions` type by Google.

- `shippingRate`

  [`ShippingRateSettings`](https://schema.org/ShippingRateSettings) or [`MonetaryAmount`](https://schema.org/MonetaryAmount)

  If applicable, use this property to specify the shipping cost for shipments from a location in the specified `shippingOrigin` to a location in the specified `shippingDestination` for orders with the specified combination of `weight`, `numItems`, and `orderValue` conditions. See also the list of [`ShippingRateSettings`](#shipping-rate-settings-properties) properties and [`MonetaryAmount`](#shipping-monetary-amount-properties) properties supported for the `ShippingConditions` type by Google. This property should only be specified if `doesNotShip` is absent or set to `false`.

- `transitTime`

  [`ServicePeriod`](https://schema.org/ServicePeriod)

  If applicable, use to specify the expected transit time between leaving the shipping origin (typically a warehouse) and arriving at the shipping destination (typically the customer). Applies to shipments from a location in the specified `shippingOrigin` property to a location in the specified `shippingDestination` property for orders with the specified combination of `weight`, `numItems`, and `orderValue` conditions. See also the list of [`ServicePeriod`](#shipping-service-transit-time-properties) properties supported by Google. This property should only be specified if the `doesNotShip` property is absent or set to `false`.

- `weight`

  [`QuantitativeValue`](https://schema.org/QuantitativeValue)

  The package's weight range for this shipping conditions object, if applicable. See also the list of [`QuantitativeValue`](#shipping-quantitative-value-properties) properties related to the `ShippingConditions` type supported by Google.

#### `DefinedRegion` {#defined-region-properties}

Use the `DefinedRegion` type to create custom areas so that accurate shipping costs and transit times can be set across multiple shipping services.

Required properties

- `addressCountry`

  [`Text`](https://schema.org/Text)

  The two-letter country code, in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/ISO_3166-1) format.

Recommended properties

- `addressRegion`

  [`Text`](https://schema.org/Text)

  The country-specific region code, if applicable. The region must be a 2- or 3-character ISO 3166-2 subdivision code, without country prefix. Google Search only supports the US, Australia, and Japan. Examples: `NY` (for US, state of New York), `NSW` (for Australia, state of New South Wales), or `03` (for Japan, Iwate prefecture).

  Don't provide both a region and postal code information.

- `postalCode`

  [`Text`](https://schema.org/Text)

  The country-specific postal code, if applicable. For example, `94043`. Postal codes are supported for Australia, Canada, and the US.

#### `ServicePeriod` (for transit times) {#shipping-service-transit-time-properties}

Use the `ServicePeriod` type to represent ranges of transit times for an order.

> [!NOTE]
> You can also use the `ServicePeriod` type to specify handling times. For more information on handling times, see [`ServicePeriod`](#shipping-service-handling-time-properties).

Example:

```
"transitTime": {
  "@type": "ServicePeriod",
  "businessDays": [
    "https://schema.org/Monday",
    "https://schema.org/Tuesday",
    "https://schema.org/Wednesday",
    "https://schema.org/Thursday",
    "https://schema.org/Friday"
  ],
  "duration": {
    "@type": "QuantitativeValue",
    "minValue": 0,
    "maxValue": 2,
    "unitCode": "DAY"
  }
}
```

Recommended properties

- `businessDays`

  [`DayOfWeek`](https://schema.org/DayOfWeek)

  The days of the week when an order is an active transit, if applicable. If your organization's business days are Monday through Saturday, you don't need to add this property.

- `duration`

  [`QuantitativeValue`](https://schema.org/QuantitativeValue)

  The number of business days in transit, if applicable. See also the list of [`QuantitativeValue`](#shipping-quantitative-value-properties) properties for transit times supported by Google.

#### `QuantitativeValue` (for shipping transit times) {#transit-time-quantitative-value-properties}

Use the `QuantitativeValue` type to represent minimum and maximum order transit times. You must provide either `value` (for a fixed transit time) or `maxValue` (for an upper bound for transit time) together with the `unitCode`. `minValue` can optionally be provided to specify a lower bound for transit time.

Recommended properties

- `maxValue`

  [`Number`](https://schema.org/Number)

  The maximum number of days. The value must be a non-negative, whole number.

- `minValue`

  [`Number`](https://schema.org/Number)

  The minimum number of days, if applicable. The value must be a non-negative, whole number.

- `unitCode`

  [`Text`](https://schema.org/Text)

  The transit time unit. The value must be `DAY` or `d`.

- `value`

  [`Number`](https://schema.org/Number)

  The exact number of transit days, if known. The value must be a non-negative, whole number. If provided, `minValue` and `maxValue` must not be specified.

#### `QuantitativeValue` (in the context of shipping packing dimensions) {#shipping-quantitative-value-properties}

In the context of `ShippingConditions`, use the `QuantitativeValue` type to represent ranges of values of shipping packing dimensions (`weight` and `numItems`) for which a particular shipping rate and transit time apply. Either the `minValue` or `maxValue` property must be provided. The `minValue` property defaults to 0 and the `maxValue` property defaults to infinity when not provided.

> [!NOTE]
> You can also use the `QuantitativeValue` type to specify handling times under the `ShippingService` type as well as transit times under the `ShippingConditions` type. For more information, see [`QuantitativeValue` for handling times](#handling-time-quantitative-value-properties) and [`QuantitativeValue` for transit times](#transit-time-quantitative-value-properties).

Recommended properties

- `maxValue`

  [`Number`](https://schema.org/Number)

  The maximum number for the dimension (`weight` or `numItems`), if applicable. Defaults to infinity when not provided.

- `minValue`

  [`Number`](https://schema.org/Number)

  The minimum number for the dimension (`weight` or `numItems`), if applicable. Must be less than `maxValue`. Defaults to 0 when not provided.

- `unitCode`

  [`Text`](https://schema.org/Text)

  A unit relevant to the dimension (`weight` or `numItems`), if applicable. in UN/CEFACT Common Code (three characters) format:

  - For weight units, the value must be `LBR` (pound) or `KGM` (kilogram)
  - For number of items, `unitCode` can be omitted. Alternatively, you can use UN/CEFACT Common Code name `H87`.

#### `MonetaryAmount` (in the context of shipping conditions) {#shipping-conditions-monetary-amount-properties}

In the context of shipping conditions, use the `MonetaryAmount` type to represent ranges of order values for which a particular shipping rate and delivery time apply. Either the `minValue` or `maxValue` property must be provided. When not provided, the `minValue` property defaults to 0 and the `maxValue` property defaults to infinity. Note that you can also use the `MonetaryAmount` type in a different format to [specify shipping costs](#shipping-monetary-amount-properties).

Required properties

- `currency`

  [`Text`](https://schema.org/Text)

  The currency code for the order value in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format.

- `maxValue`

  [`Number`](https://schema.org/Number)

  The maximum value of the order. Defaults to infinity when not provided.

- `minValue`

  [`Number`](https://schema.org/Number)

  The minimum value of the order. Defaults to 0 when not provided.

#### `MonetaryAmount` (in the context of shipping rate) {#shipping-monetary-amount-properties}

In the context of shipping rates, use the `MonetaryAmount` type to specify a specific or maximum shipping rate for a given shipping condition. You can use the `MonetaryAmount` type as a simpler alternative to the more complex `ShippingRateSettings` and it can be used when you just need to specify a specific or maximum shipping rate. Either the `maxValue` or `value` property must be provided together with the `currency` property.

Required properties

- `currency`

  [`Text`](https://schema.org/Text)

  The currency code for the shipping cost in [ISO 4217](https://en.wikipedia.org/wiki/ISO_4217) format.

- `maxValue`

  [`Number`](https://schema.org/Number)

  The maximum shipping cost for the given shipping condition. If you specify the `maxValue` property, don't specify the `value` property.

- `value`

  [`Number`](https://schema.org/Number)

  The fixed shipping cost for the given shipping condition. For free shipping, use `0` as the value.

#### `ShippingRateSettings` (in the context of shipping rate) {#shipping-rate-settings-properties}

In the context of shipping rates, use the `ShippingRateSettings` type to specify the shipping rate for a given shipping condition as a percentage of the order value or weight of the ordered goods. Either the `orderPercentage` or `weightPercentage` property must be provided when using the `ShippingRateSettings` type.

> [!NOTE]
> The `MonetaryAmount` type is a simpler alternative to the more complex `ShippingRateSettings` type, and can be used when you just need to specify a fixed shipping rate.

Recommended properties

- `orderPercentage`

  [`Number`](https://schema.org/Number)

  The shipping cost for the given shipping condition as a fraction of the order value. Use a value between `0` and `1`.

- `weightPercentage`

  [`Number`](https://schema.org/Number)

  The shipping cost for the given shipping condition as a fraction of the weight of the shipped goods. Use a value between `0` and `1`.

#### `OpeningHoursSpecification` (in the context of seasonal shipping overrides) {#shipping-opening-hours-properties}

In the context of shipping conditions, use the `OpeningHoursSpecification` type to represent when the condition is valid, for example due to seasonal holidays. At least one of the `validFrom` and `validThrough` properties must be provided when using the `OpeningHoursSpecification` type.

Recommended properties

- `validFrom`

  [`Date`](https://schema.org/Date)

  The first date when the shipping condition is valid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.

- `validThrough`

  [`Date`](https://schema.org/Date)

  The last date when the shipping condition is valid, in [ISO 8601](https://en.wikipedia.org/wiki/ISO_8601) format.

## Alternative approach to configuring shipping settings with Google {#alternative-approach-returns-settings}

Retailer shipping policies can get complicated and may change frequently. If you're having trouble indicating and keeping your shipping details up-to-date with markup and have a Google Merchant Center account, consider configuring your [delivery settings](https://support.google.com/merchants/answer/12577710) in Google Merchant Center. You can alternatively configure account-level [shipping policies in Search Console](https://support.google.com/webmasters/answer/14907594), which get automatically added to Merchant Center.

### Combining multiple shipping configurations {#precedence}

If you're combining various shipping configurations, keep in mind how you can override your policy information based on the order of precedence. For example, if you provide both shipping policy markup on your site and shipping policy settings in Search Console, Google will only use the information provided in Search Console.

Google uses the following order of precedence (from strongest to weakest):

- Content API for Shopping ([account level shipping settings](https://developers.google.com/shopping-content/guides/how-tos/account-level-tax-shipping))
- Settings in [Merchant Center](https://support.google.com/merchants/answer/12577710) or [Search Console](https://support.google.com/webmasters/answer/14907594)
- [Product-level merchant listing markup](merchant-listing.md)
- Organization-level markup

## Troubleshooting {#troubleshooting}

If you're having trouble implementing or debugging structured data, here are some resources that may help you.

- If you're using a content management system (CMS) or someone else is taking care of your site, ask them to help you. Make sure to forward any Search Console message that details the issue to them.
- Google does not guarantee that features that consume structured data will show up in search results. For a list of common reasons why Google may not show your content in a rich result, see the [General Structured Data Guidelines](sd-policies.md).
- You might have an error in your structured data. Check the [list of structured data errors](https://support.google.com/webmasters/answer/13300873) and the [Unparsable structured data report](https://support.google.com/webmasters/answer/9166415).
- If you received a structured data manual action against your page, the structured data on the page will be ignored (although the page can still appear in Google Search results). To fix [structured data issues](https://support.google.com/webmasters/answer/9044175#zippy=%2Cstructured-data-issue), use the [Manual Actions report](https://support.google.com/webmasters/answer/9044175).
- Review the [guidelines](#guidelines) again to identify if your content isn't compliant with the guidelines. The problem can be caused by either spammy content or spammy markup usage. However, the issue may not be a syntax issue, and so the Rich Results Test won't be able to identify these issues.
- Structured data issues can affect how your site's content appears in search results. Use this [Troubleshoot missing rich results / drop in total rich results](https://support.google.com/webmasters/answer/13300208) guide to review a step-by-step approach to identify, fix, and validate these issues in Search Console.
- Allow time for re-crawling and re-indexing. Remember that it may take several days after publishing a page for Google to find and crawl it. For general questions about crawling and indexing, check the [Google Search crawling and indexing FAQ](https://developers.google.com/search/help/crawling-index-faq).
- Post a question in the [Google Search Central forum](https://support.google.com/webmasters/community).
