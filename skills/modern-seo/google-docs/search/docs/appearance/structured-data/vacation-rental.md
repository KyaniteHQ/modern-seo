---
source: https://developers.google.com/search/docs/appearance/structured-data/vacation-rental
updated: 2026-09-08
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 27 Before You Begin
- 33 How to add structured data
- 55 Example
- 194 Eligibility guidelines
- 205 Structured data type definitions
  - 209 `VacationRental`
- 726 Monitor rich results with Search Console
  - 736 After deploying structured data for the first time
  - 744 After releasing new templates or updating your code
  - 751 Analyzing traffic periodically
- 755 Troubleshooting
<!-- end of contents -->

# Vacation rental (`VacationRental`) structured data {#vacation-rental-vacationrental-structured-data}

![An illustration of vacation rentals in Google Search](https://developers.google.com/static/search/docs/images/vacation-rental-rich-result.png)

When you add structured data to your vacation rental listing pages, Google Search can show your listing in richer ways. Users can see listing information, such as the name, description, images, location, rating, reviews and more right in search results.

## Before You Begin {#before-you-begin}

These instructions are intended for sites that have already connected with a Google Technical Account Manager and have access to the [Hotel Center](https://hotelcenter.google.com/). If you're interested in integrating your vacation rental listings, you can fill out the [vacation rental interest form](https://services.google.com/fb/forms/googlevacationrentalsinterestform/). Filling out the form is an expression of interest and doesn't guarantee an invitation into the Early Adopters Program.

This feature is limited to sites that meet certain eligibility criteria and additional [steps are required](https://support.google.com/hotelprices/answer/11946837) to complete the integration. To learn more about how to list your vacation rentals on Google, visit the integration [starter guide](https://support.google.com/hotelprices/answer/12568039).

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

## Example {#examples}

Here's an example of a simple vacation rental listing using JSON-LD.

<br>

```
<html>
  <head>
    <title>My Beautiful Vacation Rental</title>
    <script type="application/ld+json">
      {
        "@context": "https://schema.org",
        "@type": "VacationRental",
        "additionalType": "HolidayVillageRental",
        "brand": {
          "@type": "Brand",
          "name": "brandIdName"
        },
        "containsPlace": {
          "@type": "Accommodation",
          "additionalType": "EntirePlace",
          "bed": [{
            "@type": "BedDetails",
            "numberOfBeds" : 1,
            "typeOfBed": "Queen"
          },
          {
            "@type": "BedDetails",
            "numberOfBeds" : 2,
            "typeOfBed": "Single"
          }],
         "occupancy": {
            "@type": "QuantitativeValue",
            "value" : 2
          },
          "amenityFeature": [
            {
              "@type": "LocationFeatureSpecification",
              "name": "ac",
              "value": true
            },
            {
              "@type": "LocationFeatureSpecification",
              "name": "airportShuttle",
              "value": true
            },
            {
             "@type": "LocationFeatureSpecification",
              "name": "balcony",
              "value": true
            },
            {
              "@type": "LocationFeatureSpecification",
              "name": "beachAccess",
              "value": true
            },
            {
              "@type": "LocationFeatureSpecification",
              "name": "childFriendly",
              "value": true
            }
          ],
          "floorSize": {
            "@type": "QuantitativeValue",
            "value" : 75,
            "unitCode": "MTK"
          },
          "numberOfBathroomsTotal": 1,
          "numberOfBedrooms": 3,
          "numberOfRooms": 5
        },
        "identifier": "abc123",
        "latitude": "42.12345",
        "longitude": "101.12345",
        "name": "My Beautiful Vacation Rental",
        "address": {
          "addressCountry": "US",
          "addressLocality": "Mountain View",
          "addressRegion": "California",
          "postalCode": "94043",
          "streetAddress": "1600 Amphitheatre Pkwy, Unit 6E"
        },
        "aggregateRating": {
          "ratingValue": 4.5,
          "ratingCount": 10,
          "reviewCount": 3,
          "bestRating": 5
        },
        "image": [
          "https://example.com/mylisting/unit_image1.png",
          "https://example.com/mylisting/unit_image2.png",
          "https://example.com/mylisting/unit_image3.png",
          "https://example.com/mylisting/unit_image4.png",
          "https://example.com/mylisting/unit_image5.png",
          "https://example.com/mylisting/unit_image6.png",
          "https://example.com/mylisting/unit_image7.png",
          "https://example.com/mylisting/unit_image8.png"
        ],
        "checkinTime": "18:00:00+08:00",
        "checkoutTime": "11:00:00+08:00",
        "description": "A great Vacation Rental in the perfect neighborhood.",
        "knowsLanguage": ["en-US", "fr-FR"],
        "review": [{
          "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": 4,
            "bestRating": 5
          },
          "author": {
            "@type": "Person",
            "name": "Lillian Ruiz"
          },
          "datePublished": "2024-12-01",
          "contentReferenceTime": "2024-11-17"
        },
        {
          "@type": "Review",
          "reviewRating": {
            "@type": "Rating",
            "ratingValue": 5,
            "bestRating": 5
          },
          "author": {
            "@type": "Person",
            "name": "John S."
          },
          "datePublished": "2024-10-01",
          "contentReferenceTime": "2024-09-28"
        }
      ]
      }
    </script>
  </head>
  <body></body>
  </html>
```

## Eligibility guidelines {#guidelines}

You must follow these guidelines for your vacation rental structured data to be eligible for use in Google Search.

- [Vacation Rental Policies](https://support.google.com/hotelprices/topic/12028304)
- [Search Essentials](../../essentials.md)
- [General structured data guidelines](sd-policies.md)

> [!WARNING]
> **Warning:** If your site violates one or more of these guidelines, then Google may take [manual action](https://support.google.com/webmasters/answer/2604824) against it. Once you have remedied the problem, you can submit your site for [reconsideration](https://support.google.com/webmasters/answer/35843).

## Structured data type definitions {#structured-data-type-definitions}

The following tables list properties and usage for marking up vacation rental listings using [schema.org/VacationRental](https://schema.org/VacationRental). You must include the required properties for your structured data to be eligible for display. You can also include the recommended properties to add more information about your content, which will provide a better user experience.

### `VacationRental` {#vacation-rental-sd}

The full definition of `VacationRental` is available at [schema.org/VacationRental](https://schema.org/VacationRental).

Required properties

- `containsPlace`

  [`Accommodation`](https://schema.org/Accommodation)

  A vacation rental listing must contain one [Accommodation](https://schema.org/Accommodation) to markup additional details such as beds, occupancy, number of rooms, and `amenityFeature` properties.

- `containsPlace.occupancy`

  [`QuantitativeValue`](https://schema.org/QuantitativeValue)

  Information about the maximum number of guests allowed to stay at the vacation rental listing.

  ```
  "occupancy": {
    "@type": "QuantitativeValue",
    "value" : 5
    }
  ```

- `containsPlace.occupancy.value`

  [`Integer`](https://schema.org/Integer)

  The numerical value of guests allowed to stay at the vacation rental listing.

- `identifier`

  [`Text`](https://schema.org/Text)

  A unique identifier for the property.

  Additional guidelines:

  - The identifier must be independent of the listing content; for example, it won't change when the property owner updates the listing name or number of bedrooms.
  - The same identifier must be used for the same listing in different languages.

- `image`

  Repeated [`URL`](https://schema.org/URL)

  One or more images of the listing. The listing must have a minimum of 8 photos (at least 1 image of each of the following: bedroom, bathroom, and common area).

  Additionally, follow the [Property listing image requirements](https://developers.google.com/hotels/vacation-rentals/dev-guide/onboarding#property_listing_image_requirements).

- `latitude` (or `geo.latitude`)

  [`Number`](https://schema.org/Number)

  The latitude of the listing's location. Precision must be at least 5 decimal places.

- `longitude` (or `geo.longitude`)

  [`Number`](https://schema.org/Number)

  The longitude of the listing's location. Precision must be at least 5 decimal places.

- `name`

  [`Text`](https://schema.org/Text)

  The name of the vacation rental listing.

Recommended properties

- `additionalType`

  [`Text`](https://schema.org/Text)

  The type of vacation rental listing. Here are some suggested values:

  - `Apartment`
  - `Bungalow`
  - `Cabin`
  - `Chalet`
  - `Cottage`
  - `Gite`
  - `HolidayVillageRental`
  - `House`
  - `Villa`
  - `VacationRental`

  The full definitions of these values are in [Categories for lodging businesses](https://support.google.com/hotelprices/answer/9970971?ref_topic=10062823#VR).

- `address`

  [`PostalAddress`](https://schema.org/PostalAddress)

  The full, physical location of the vacation rental.

  Provide the street address, city, state or region, and postal code for the vacation rental. If applicable, provide the unit or apartment number.

  Note that P.O. boxes or other mailing-only addresses are not considered full, physical addresses.

  ```
  "address": {
    "addressCountry": "US",
    "addressLocality": "Mountain View",
    "addressRegion": "California",
    "postalCode": "94043",
    "streetAddress": "1600 Amphitheatre Pkwy, Apartment 4E"
  }
  ```

- `address.addressCountry`

  [`Text`](https://schema.org/Text)

  The country of your vacation listing, using the two-letter [ISO 3166-1 alpha-2 country code](https://wikipedia.org/wiki/ISO_3166-1).

- `address.addressLocality`

  [`Text`](https://schema.org/Text)

  The city of your vacation listing.

- `address.addressRegion`

  [`Text`](https://schema.org/Text)

  The name of the listings's state, region, or province.

- `address.postalCode`

  [`Text`](https://schema.org/Text)

  The postal code for your vacation listing.

- `address.streetAddress`

  [`Text`](https://schema.org/Text)

  The full street address of your vacation listing, including the unit or apartment number if applicable.

- `aggregateRating`

  [`AggregateRating`](https://schema.org/AggregateRating)

  The average vacation rental rating is based on multiple ratings or reviews. Follow the [review snippet guidelines](review-snippet.md#guidelines) and the list of required and recommended [aggregate rating properties](review-snippet.md#aggregated-rating-type-definition).

- `brand`

  [`Brand`](https://schema.org/Brand)

  The brand ID associated with this property. Read more about how to to associate your properties to brands and how link your brand icons and display names to respective brand IDs in the [Hotel Center documentation](https://support.google.com/hotelprices/answer/9919249).

  ```
  "brand": {
    "@type": "Brand",
    "name" : "brandIdName"
  }
  ```

- `checkinTime`

  [`Time`](https://schema.org/Time)

  The earliest time someone may check into a lodging establishment in [ISO 8601 format](https://wikipedia.org/wiki/ISO_8601).

  Example: `14:30:00+08:00`

- `checkoutTime`

  [`Time`](https://schema.org/Time)

  The latest time someone may check into a lodging establishment in [ISO 8601 format](https://wikipedia.org/wiki/ISO_8601).

  Example: `14:30:00+08:00`

- `containsPlace.additionalType`

  [`Text`](https://schema.org/Text)

  The type of room for this accommodation. Use one of the following values:

  - `EntirePlace`
  - `PrivateRoom`
  - `SharedRoom`

- `containsPlace.amenityFeature`

  Repeated [`amenityFeature`](https://schema.org/amenityFeature)

  Whether the property has a certain feature or amenity. Boolean examples follow this pattern:

  ```
  "amenityFeature": {
    "@type": "LocationFeatureSpecification",
    "name" : "featureName",
    "value": true
  }
  ```

  **Boolean values**

  Use one of the following values for the `amenityFeature.name` property. The values must be in English, even for non-English listings.

  - `ac`

    Whether the property has air conditioning.

  - `airportShuttle`

    Whether the host provides transportation to and from airport or other terminals.

  - `balcony`

    Whether the property has a balcony.

  - `beachAccess`

    Whether the property has access to a public beach close to the property.

  - `childFriendly`

    Whether the property is suitable for children.

  - `crib`

    Whether the property provides a crib.

  - `elevator`

    Whether the property has an elevator.

  - `fireplace`

    Whether the property has a fireplace.

  - `freeBreakfast`

    Whether the property has breakfast included.

  - `gymFitnessEquipment`

    Whether the property has a gym or fitness equipment.

  - `heating`

    Whether the property has heating.

  - `hotTub`

    Whether the property has a hot tub.

  - `instantBookable`

    Whether the property is instantly bookable through the checkout process. The alternative is waiting for approval.

  - `ironingBoard`

    Whether the property has ironing boards available.

  - `kitchen`

    Whether the property has a kitchen.

  - `microwave`

    Whether the property has a microwave available.

  - `outdoorGrill`

    Whether the property has a grill.

  - `ovenStove`

    Whether the property has an oven or a stove.

  - `patio`

    Whether the property has a patio.

  - `petsAllowed`

    Whether the guest is allowed to bring a pet to the property.

    > [!NOTE]
    > You can use the `containsPlace.petsAllowed` property instead of this field.

  - `pool`

    Whether the property has a pool.

  - `privateBeachAccess`

    Whether the property has dedicated access to a non-public beach.

  - `selfCheckinCheckout`

    Whether the property supports self checkin and checkout.

  - `smokingAllowed`

    Whether smoking is allowed in the unit.

    > [!NOTE]
    > You can use the `containsPlace.smokingAllowed` property instead of this field.

  - `tv`

    Whether the property has a TV.

  - `washerDryer`

    Whether the property has laundry appliances.

  - `wheelchairAccessible`

    Whether the property is wheelchair accessible.

  - `wifi`

    Whether the property has wifi.

  **Non-boolean values**

  We also support the following non-boolean `name` and `value` pairs for `amenityFeature`. Both values must be in English, even for non-English listings.

  Non-boolean values follow this pattern:

  ```
  "amenityFeature": {
    "@type": "LocationFeatureSpecification",
    "name" : "featureName",
    "value": "detail"
    }
  ```

  - `internetType`

    The type of internet available on the property. Here are some suggested values:

    - `Free`
    - `Paid`
    - `None`

    ```
    "amenityFeature": {
      "@type": "LocationFeatureSpecification",
      "name" : "internetType",
      "value": "Free"
    }
    ```

  - `parkingType`

    The type of parking available on the property. Here are some suggested values:

    - `Free`
    - `Paid`
    - `None`

    ```
    "amenityFeature": {
      "@type": "LocationFeatureSpecification",
      "name" : "parkingType",
      "value": "Free"
    }
    ```

  - `poolType`

    The type of pool available on the property. Here are some suggested values:

    - `Indoor`
    - `Outdoor`
    - `None`

    > [!NOTE]
    > Only English strings are supported.

    ```
    "amenityFeature": {
      "@type": "LocationFeatureSpecification",
      "name" : "poolType",
      "value": "Outdoor"
    }
    ```

  - `licenseNum`

    The license number (tourist or business) required to be shown for properties in certain regions of the world. It could be repeated and, if multiple licenses exist, we suggest adding the authority of the license as context (for example: `Paris: 123456ABC`).

    ```
    "amenityFeature": {
      "@type": "LocationFeatureSpecification",
      "name" : "licenseNum",
      "value": "Paris: 123456ABC"
    }
    ```

- `containsPlace.bed`

  Repeated [`BedDetails`](https://schema.org/BedDetails)

  Information about the type and number of beds in the listing.

  ```
  "bed": [{
    "@type": "BedDetails",
    "numberOfBeds" : 1,
    "typeOfBed": "Queen"
    },
    {
    "@type": "BedDetails",
    "numberOfBeds" : 2,
    "typeOfBed": "Single"
    }]
  ```

- `containsPlace.bed.numberOfBeds`

  [`Integer`](https://schema.org/Integer)

  The number of beds in the listing.

- `containsPlace.bed.typeOfBed`

  [`Text`](https://schema.org/Text)

  The type of beds in the listing. Here are some suggested values:

  - `CaliforniaKing`
  - `King`
  - `Queen`
  - `Full`
  - `Double`
  - `SemiDouble`
  - `Single`

- `containsPlace.floorSize`

  [`QuantitativeValue`](https://schema.org/QuantitativeValue)

  Size of the accommodation. It must be specified using `unitCode` property values:

  - For square feet: `FTK` or `SQFT`
  - For square meters: `MTK` or `SQM`

  ```
  "floorSize": {
    "@type": "QuantitativeValue",
    "value" : 75,
    "unitCode": "MTK"
    }
  ```

- `containsPlace.numberOfBathroomsTotal`

  [`Integer`](https://schema.org/Integer)

  The total bathrooms in the listing. Follow real estate conventions as [documented in RESO](https://ddwiki.reso.org/display/DDW17/BathroomsTotalInteger+Field) and use the simple sum of the number of bathrooms. For example, for a property with two full bathrooms and one half bathroom, the total number of bathrooms is 2.5.

- `containsPlace.numberOfBedrooms`

  [`Integer`](https://schema.org/Integer)

  The total number of bedrooms in the listing.

- `containsPlace.numberOfRooms`

  [`Integer`](https://schema.org/Integer)

  The total number of rooms in the listing.

- `description`

  [`Text`](https://schema.org/Text)

  A description of the property.

- `knowsLanguage`

  `Repeated` [`Text`](https://schema.org/Text)

  The languages the host can speak. Use language codes from the IETF BCP 47 standard, such as `en-US` or `fr-FR`.

- `review`

  `Repeated` [`Review`](https://schema.org/Review)

  One or more user reviews of the listing. Follow the [review snippet guidelines](review-snippet.md#guidelines) and the list of required and recommended [review properties](review-snippet.md#review-properties).

  > [!IMPORTANT]
  > **Note**: For vacation rentals, the `review.datePublished` is a required field.

  ```
  "review": {
    "@type": "Review",
    "reviewRating": {
      "@type": "Rating",
      "ratingValue": 4,
      "bestRating": 5
    },
    "datePublished": "2023-02-09"
    "author": {
      "@type": "Person",
      "name": "Lillian R"
    }
  }
  ```

- `review.contentReferenceTime`

  [`DateTime`](https://schema.org/DateTime)

  > [!IMPORTANT]
  > This property is **required for vacation listings located in France**.

  The start date of the author's stay.

## Monitor rich results with Search Console {#monitor}

Search Console is a tool that helps you monitor how your pages perform in Google Search. You don't have to sign up for Search Console to be included in Google Search results, but it can help you understand and improve how Google sees your site. We recommend checking Search Console in the following cases:

1. [After deploying structured data for the first time](#after-deploying)
2. [After releasing new templates or updating your code](#after-releasing)
3. [Analyzing traffic periodically](#analyzing-periodically)

[video](https://www.youtube.com/watch?v=Vmfvf8nG09k)

### After deploying structured data for the first time {#after-deploying}

After Google has indexed your pages, look for issues using the relevant [Rich result status report](https://support.google.com/webmasters/answer/7552505). Ideally, there will be an increase of valid items, and no increase in invalid items. If you find issues in your structured data:

1. [Fix the invalid items](#troubleshooting).
2. [Inspect a live URL](https://support.google.com/webmasters/answer/9012289#test_live_page) to check if the issue persists.
3. [Request validation](https://support.google.com/webmasters/answer/13300208) using the status report.

### After releasing new templates or updating your code {#after-releasing}

When you make significant changes to your website, monitor for increases in structured data invalid items.

- If you see an **increase in invalid items**, perhaps you rolled out a new template that doesn't work, or your site interacts with the existing template in a new and bad way.
- If you see a **decrease in valid items** (not matched by an increase in invalid items), perhaps you are no longer embedding structured data in your pages. Use the [URL Inspection tool](https://support.google.com/webmasters/answer/9012289) to learn what is causing the issue.

### Analyzing traffic periodically {#analyzing-periodically}

Analyze your Google Search traffic using the [Performance Report](https://support.google.com/webmasters/answer/7576553). The data will show you how often your page appears as a rich result in Search, how often users click on it and what is the average position you appear on search results. You can also automatically pull these results with the [Search Console API](https://developers.google.com/webmaster-tools/search-console-api-original/v3/how-tos/search_analytics).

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
