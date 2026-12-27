---
source: https://developers.google.com/search/docs/essentials/spam-policies
updated: 2026-11-23
changed: from Google's web page to Markdown by KyaniteHQ, see NOTICE
---

<!-- contents: line and heading -->
- 53 Cloaking
- 66 Doorway abuse
- 75 Expired domain abuse
- 83 Hacked content
- 94 Hidden text and link abuse
- 111 Keyword stuffing
- 123 Link spam
- 159 Machine-generated traffic
- 163 Malicious practices
  - 173 Back button hijacking FAQ
    - 175 Some back button hijacking was caused by third-party advertising platforms. Are you preventing sites from importing code hosted by advertising platforms?
    - 179 Can users report sites that engage in back button hijacking?
    - 183 Does this policy apply to sites in Google Discover?
    - 187 Does the back button hijacking policy apply if a user arrives at a website from a non-Search channel (such as social media) and experiences back button hijacking when trying to return to the source?
    - 191 Does the back button hijacking policy apply when a website opens an external app, which then prevents the user from returning to the original destination?
- 195 Misleading functionality
- 202 Scaled content abuse
- 216 Scraping
- 225 Site reputation policy
  - 256 More detailed guidance
  - 291 FAQ
    - 293 Will manual action taken outside the EEA affect the ranking of my site within the EEA?
    - 299 A portion of my site was previously subject to manual action under this policy in the EEA. What happens now?
    - 307 What happens when a part of my site is categorized as separate from the main domain for being out of line with this policy?
    - 315 What can I do if I disagree with the action taken on the domain?
- 321 Sneaky redirects
- 336 Thin affiliation
- 344 User-generated spam
- 355 Other practices that can lead to demotion or removal
  - 357 Legal removals
  - 361 Personal information removals
  - 365 Policy circumvention
  - 372 Scam and fraud
<!-- end of contents -->

# Spam policies for Google web search {#spam-policies-for-google-web-search}

In the context of Google Search, spam refers to techniques used to deceive users or manipulate our Search systems into featuring content prominently, such as attempting to manipulate Search systems into ranking content highly or attempting to manipulate generative AI responses in Google Search. Our spam policies help protect users and improve the quality of Search results. To be eligible to appear in Google web search results, content (web pages, images, videos, news content or other material that Google finds from across the web) shouldn't violate [Google Search's overall policies](https://support.google.com/websearch/answer/10622781) or the spam policies listed on this page. These policies apply to all web search results, including those from Google's own properties.

We detect policy-violating practices both through automated systems and, as needed, human review that can result in a [manual action](https://support.google.com/webmasters/answer/9044175). Sites that violate our policies may rank lower in results or not appear in results at all.

If you believe that a site is violating Google's spam policies, let us know by [filing a search quality user report](https://developers.google.com/search/docs/advanced/guidelines/report-spam). We're focused on developing scalable and automated solutions to problems, and we'll use these reports to further improve our spam detection systems.

Our policies cover common spam practices, but Google may act against any type of spam practices we detect.

## Cloaking {#cloaking}

Cloaking refers to the practice of presenting different content to users and search engines with the intent to manipulate search rankings and mislead users. Examples of cloaking include:

- Showing a page about travel destinations to search engines while showing a page about discount drugs to users
- Inserting text or keywords into a page only when the user agent that is requesting the page is a search engine, not a human visitor

If your site uses technologies that search engines have difficulty accessing, like [JavaScript](../crawling-indexing/javascript/javascript-seo-basics.md) or [images](../appearance/google-images.md), see our recommendations for making that content accessible to search engines and users without cloaking.

If a site is hacked, it's not uncommon for the hacker to use cloaking to make the hack harder for the site owner to detect. Read more about [fixing hacked sites](https://web.dev/articles/hacked) and avoiding being hacked.

If you operate a paywall or a content-gating mechanism, we don't consider this to be cloaking if Google can see the full content of what's behind the paywall just like any person who has access to the gated material and if you follow our [Flexible Sampling general guidance](../appearance/flexible-sampling.md).

## Doorway abuse {#doorways}

Doorway abuse is when sites or pages are created to rank for specific, similar search queries. They lead users to intermediate pages that aren't as useful as the final destination. Examples of doorway abuse include:

- Having multiple websites with slight variations to the URL and home page to maximize their reach for any specific query
- Having multiple domain names or pages targeted at specific regions or cities that funnel users to one page
- Generating pages to funnel visitors into the actual usable or relevant portion of a site
- Creating substantially similar pages that are closer to search results than a clearly defined, browseable hierarchy

## Expired domain abuse {#expired-domains}

Expired domain abuse is where an expired domain name is purchased and repurposed primarily to manipulate search rankings by hosting content that provides little to no value to users. Illustrative examples include, but aren't limited to:

- Affiliate content on a site previously used by a government agency
- Commercial medical products being sold on a site previously used by a non-profit medical charity
- Casino-related content on a former elementary school site

## Hacked content {#hacked-content}

Hacked content is any content placed on a site without permission, due to vulnerabilities in a site's security. Hacked content gives poor search results to our users and can potentially install malicious content on their machines. Examples of hacking include:

- **Code injection**: When hackers gain access to your website, they might try to inject malicious code into existing pages on your site. This often takes the form of malicious JavaScript injected directly into the site, or into iframes.
- **Page injection**: Sometimes, due to security flaws, hackers are able to add new pages to your site that contain spammy or malicious content. These pages are often meant to manipulate search engines or to [attempt phishing](https://support.google.com/websearch/answer/106318). Your existing pages might not show signs of hacking, but these newly-created pages could harm your site's visitors or your site's performance in search results.
- **Content injection**: Hackers might also try to subtly manipulate existing pages on your site. Their goal is to add content to your site that search engines can see but which may be harder for you and your users to spot. This can involve adding [hidden links or hidden text](#hidden-text-and-links) to a page by using CSS or HTML, or it can involve more complex changes like [cloaking](#cloaking).
- **Redirects**: Hackers might inject malicious code to your website that redirects some users to harmful or spammy pages. The kind of redirect sometimes depends on the referrer, user agent, or device. For example, clicking a URL in Google Search results could redirect you to a suspicious page, but there is no redirect when you visit the same URL directly from a browser.

Here are our tips on [fixing hacked sites](https://web.dev/articles/hacked) and avoiding being hacked.

## Hidden text and link abuse {#hidden-text-and-links}

Hidden text or link abuse is the practice of placing content on a page in a way solely to manipulate search engines and not to be easily viewable by human visitors. Examples of hidden text or link abuse include:

- Using white text on a white background
- Hiding text behind an image
- Using CSS to position text off-screen
- Setting the font size or opacity to 0
- Hiding a link by only linking one small character (for example, a hyphen in the middle of a paragraph)

There are many web design elements today that utilize showing and hiding content in a dynamic way to improve user experience; these elements don't violate our policies:

- Accordion or tabbed content that toggle between hiding and showing additional content
- Slideshow or slider that cycles between several images or text paragraphs
- Tooltip or similar text that displays additional content when users interact with over an element
- Text that's only accessible to screen readers and is intended to improve the experience for those using screen readers

## Keyword stuffing {#keyword-stuffing}

Keyword stuffing refers to the practice of filling a web page with keywords or numbers in an attempt to manipulate rankings in Google Search results. Often these keywords appear in a list or group, unnaturally, or out of context. Examples of keyword stuffing include:

- Lists of phone numbers without substantial added value

- Blocks of text that list cities and regions that a web page is trying to rank for

- Repeating the same words or phrases so often that it sounds unnatural. For example:

  > Unlimited app store credit. There are so many sites that claim to offer app store credit for $0 but they're all fake and always mess up with users looking for unlimited app store credits. You can get limitless credits for app store right here on this website. Visit our unlimited app store credit page and get it today!

## Link spam {#link-spam}

Link spam is the practice of creating links to or from a site primarily for the purpose of manipulating search rankings. The following are examples of link spam:

- Buying or selling links for ranking purposes. This includes:

  - Exchanging money for links, or posts that contain links
  - Exchanging goods or services for links
  - Sending someone a product in exchange for them writing about it and including a link

- Excessive link exchanges ("Link to me and I'll link to you") or partner pages exclusively for the sake of cross-linking

- Using automated programs or services to create links to your site

- Requiring a link as part of a Terms of Service, contract, or similar arrangement without allowing a third-party content owner the choice of [qualifying the outbound link](../crawling-indexing/qualify-outbound-links.md)

- Text advertisements or text links that don't block ranking credit

- Advertorials or native advertising where payment is received for articles that include links that pass ranking credit, or links with optimized anchor text in articles, guest posts, or press releases distributed on other sites. For example:

  > There are many [wedding rings](https://www.example.com/) on the market. If you want to have a [wedding](https://www.example.com/), you will have to pick the [best ring](https://www.example.com/). You will also need to [buy flowers](https://www.example.com/) and a [wedding dress](https://www.example.com/).

- Low-quality directory or bookmark site links

- Keyword-rich, hidden, or low-quality links embedded in widgets that are distributed across various sites

- Widely distributed links in the footers or templates of various sites

- Forum comments with optimized links in the post or signature, for example:

  > Thanks, that's great info!<br>- Paul<br>[paul's pizza](https://www.example.com/) [san diego pizza](https://www.example.com/) [best pizza san diego](https://www.example.com/)

- Creating low-value content primarily for the purposes of manipulating linking and ranking signals

Google does understand that buying and selling links is a normal part of the economy of the web for advertising and sponsorship purposes. It's not a violation of our policies to have such links as long as they are [qualified](../crawling-indexing/qualify-outbound-links.md) with a [`rel="nofollow"`](../crawling-indexing/qualify-outbound-links.md#nofollow) or [`rel="sponsored"`](../crawling-indexing/qualify-outbound-links.md#sponsored) attribute value to the `<a>` tag.

## Machine-generated traffic {#machine-generated-traffic}

Machine-generated traffic (also called [automated traffic](https://support.google.com/websearch/answer/86640)) refers to the practice of sending automated queries to Google. This includes scraping results for rank-checking purposes or other types of automated access to Google Search conducted without express permission. Machine-generated traffic consumes resources and interferes with our ability to best serve users. Such activities violate our spam policies and the [Google Terms of Service](https://policies.google.com/terms).

## Malicious practices {#malicious-practices}

Malicious practices create a mismatch between user expectations and the actual outcome, leading to a negative and deceptive user experience, or compromised user security or privacy.

The following are common examples of malicious practices:

- [Malware](../monitor-debug/security/malware.md#what_is_malware) is any software or mobile application specifically designed to harm a computer, a mobile device, the software it's running, or its users. Malware exhibits malicious behavior that can include installing software without user consent and installing harmful software such as viruses. Site owners sometimes don't realize that their downloadable files are considered malware, so these binaries might be hosted inadvertently.
- [Unwanted software](../monitor-debug/security/malware.md#what-is-unwanted-software) is an executable file or mobile application that engages in behavior that is deceptive, unexpected, or that negatively affects the user's browsing or computing experience. Examples include software that switches your home page or other browser settings to ones you don't want, or apps that leak private and personal information without proper disclosure. Site owners should make sure they don't violate the [Unwanted Software Policy](https://www.google.com/about/company/unwanted-software-policy.html) and [follow our guidelines](../monitor-debug/security/malware.md#guidelines).
- Back button hijacking is when a site interferes with user browser navigation by manipulating the browser history or other functionalities, preventing them from using their back button to immediately get back to the page they came from.

### Back button hijacking FAQ {#back-button-hijacking-faq}

#### Some back button hijacking was caused by third-party advertising platforms. Are you preventing sites from importing code hosted by advertising platforms? {#some-back-button-hijacking-was-caused-by-third-party-advertising-platforms.-are-you-preventing-sites-from-importing-code-hosted-by-advertising-platforms}

No, site owners can continue to work with advertising platforms and import code that they host. We only take action on pages that exhibit back button hijacking behavior.

#### Can users report sites that engage in back button hijacking? {#can-users-report-sites-that-engage-in-back-button-hijacking}

Yes, users can report potential spammy behavior through the [spam submission report](https://search.google.com/search-console/report-spam).

#### Does this policy apply to sites in Google Discover? {#does-this-policy-apply-to-sites-in-google-discover}

Yes, [Discover](../appearance/google-discover.md) is a part of Google Search and our spam policies apply to Discover as well.

#### Does the back button hijacking policy apply if a user arrives at a website from a non-Search channel (such as social media) and experiences back button hijacking when trying to return to the source? {#does-the-back-button-hijacking-policy-apply-if-a-user-arrives-at-a-website-from-a-non-search-channel-such-as-social-media-and-experiences-back-button-hijacking-when-trying-to-return-to-the-source}

If back button hijacking happens when a user is browsing within a browser, then the policy applies.

#### Does the back button hijacking policy apply when a website opens an external app, which then prevents the user from returning to the original destination? {#does-the-back-button-hijacking-policy-apply-when-a-website-opens-an-external-app,-which-then-prevents-the-user-from-returning-to-the-original-destination}

No, app navigation and "open in app" behaviors are outside the scope of the back button hijacking policy.

## Misleading functionality {#misleading-functionality}

Misleading functionality refers to the practice of intentionally creating sites that trick users into thinking they would be able to access some content or services but in reality can't. Examples of misleading functionality include:

- A site with a fake generator that claims to provide app store credit but doesn't actually provide the credit
- A site that claims to provide certain functionality (for example, PDF merge, countdown timer, online dictionary service), but intentionally leads users to deceptive ads rather than providing the claimed services

## Scaled content abuse {#scaled-content}

Scaled content abuse is when many pages are generated for the primary purpose of manipulating search rankings and not helping users. This abusive practice is typically focused on creating large amounts of unoriginal content that provides little to no value to users, no matter how it's created.

Examples of scaled content abuse include, but aren't limited to:

- Using generative AI tools or other similar tools to generate many pages without adding value for users
- Scraping feeds, search results, or other content to generate many pages (including through automated transformations like synonymizing, translating, or other obfuscation techniques), where little value is provided to users
- Stitching or combining content from different web pages without adding value
- Creating multiple sites with the intent of hiding the scaled nature of the content
- Creating many pages where the content makes little or no sense to a reader but contains search keywords

If you're hosting such content on your site, [exclude it from Search](../crawling-indexing/control-what-you-share.md).

## Scraping {#scraped-content}

Scraping refers to the practice of taking content from other sites, often through automated means, and hosting it with the purpose of manipulating search rankings. Examples of abusive scraping include:

- Republishing content from other sites without adding any original content or value, or even citing the original source
- Copying content from other sites, modify it only slightly (for example, by substituting synonyms or using [automated techniques](#scaled-content)), and republish it
- Reproducing content feeds from other sites without providing some type of unique benefit to the user
- Creating sites dedicated to embedding or compiling content, such as videos, images, or other media from other sites, without substantial added value to the user

## Site reputation policy {#site-reputation}

The site reputation policy applies where third-party content is published on a host site mainly because of that host's already-established ranking signals, which it has earned primarily from its first-party content. The goal of this tactic is for the content to rank better than it could otherwise on its own. We have [made changes](https://developers.google.com/search/blog/2026/08/update-site-reputation-policy) applicable to the policy in the [European Economic Area](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary:European_Economic_Area_%28EEA%29) (EEA).

> Third-party content is content that's created by an entity that's separate from the established host site. Examples of separate entities include users of that site, freelancers, white-label services, and content created by people not employed directly by the host site.

Having third-party content alone isn't inconsistent with the site reputation policy; it's only inconsistent if the third-party content is published on a host site mainly because of that host site's already-established ranking signals.

Examples inconsistent with the site reputation policy include, but aren't limited to:

- An educational site hosting a page about sponsored reviews of payday loans written by a third-party that distributes the same page to other sites across the web
- A medical site hosting a low-quality, third-party advertising page about "best casinos" that isn't integrated with the site, and that's being placed on the site to rank better due to the established site's ranking signals

Examples that are **NOT** considered inconsistent with the site reputation policy include:

- Wire service or press release service sites
- News publications that have syndicated news content from other news publications
- Sites designed to allow user-generated content, such as a forum website or comment sections
- Columns, opinion pieces, articles, and other work of an editorial nature
- Third-party content (for example, "advertorial" or "native advertising" type pages) where the purpose is to share content directly to readers (such as through promotion within the publication itself), rather than hosting the content to manipulate search rankings
- Using affiliate links throughout a page, with [links treated appropriately](#link-spam), or embedding third-party ad units throughout a page

These examples are non-exhaustive. There will be other instances where we don't take action.

Google generally applies a presumption that individual pages (including new pages) match the overall quality of other pages on the domain. If we detect that a portion of your site may be out of line with this policy, a site will be subject to human review. As part of this review, if the site is found to be inconsistent with the policy, the consequences for the way the site's pages appear in search results will vary depending on the location of users.

- **Outside the [EEA](https://ec.europa.eu/eurostat/statistics-explained/index.php?title=Glossary:European_Economic_Area_%28EEA%29)**: If a site is found to be out of line with this policy, the relevant pages may be subject to a manual action when they appear in Search results shown to users outside the EEA.
- **Within the EEA**: When pages appear in Search results shown to users within the EEA, the relevant pages may be categorized as separate from the main domain but won't be subject to the impact of manual action. This will allow the different parts of the site to rank independently of each other, on their own merits. This ensures that content is ranked in a consistent way against other content of the same nature (for example, casino content ranks against other casino content), so that users get the best possible results for their query.

If your site is affected in this way, we will notify you in the Manual actions report and in the Search Console message center. All sites will have the opportunity to [address this issue](https://support.google.com/webmasters/answer/9044175#site-reputation-abuse&zippy=%2Csite-reputation-abuse) or appeal via a reconsideration request. Eligible sites will, following the reconsideration request, also have the opportunity to [bring disputes to mediation](https://www.cedr.com/mediation-services/schemes/platform-to-business-services/the-google-search-mediation-scheme).

### More detailed guidance {#more-detailed-guidance}

On the rare occasions where we perform a human review, our overarching goal is to determine whether content on the relevant portion of the site is created with sufficient input, editorial oversight, or contribution from the host site to be considered fully integrated with the main site. This ensures that a page's rank reflects the way it is presented to and understood by users.

This review applies globally and takes into account a number of objective factors, aimed at understanding the degree to which the host domain exercises control over the page content. These may include:

- **How the content is presented**, meaning are the graphic design, formatting, typography and UX features of the content consistent with the host domain?
- **The quality of the content**, meaning, are there quality issues present on the page that don't appear on the main domain and otherwise suggest a departure from the standard of quality of the main domain?
- **Its stated or implied authorship**, meaning, is there an explicit acknowledgement of ownership or responsibility for the content? Are there indications that contest the stated authorship of the content?
- **Does the content appear on multiple other sites in identical or near-identical form**, meaning, the same identical or near-identical content appears on multiple other sites?

Importantly, not one of these factors is either necessary or sufficient on its own to determine whether a given portion of a site is in line with this policy. Based on the particular situation, some factors may be more relevant than others, and other evidence may need to be taken into account (for example, if certain pages on a site are part of third-party marketing material for manipulating Search ranking). Here are some examples of how we might approach this:

1. **Not likely to take action: integrated coupons' deals section**

   A publisher hosts a coupons and deals section in partnership with a specialist provider, on a different CMS than the main site, under a sub-folder fully integrated in the homepage and in the snippets available in the publisher's articles. The coupons are organized under different categories specific for that publisher (for example, special deals, beauty, home appliances, clothes, local shops), even if some of the codes may be available elsewhere.

   The commercial communications character is clearly disclosed and the section provides disclaimers identifying the publisher as editorially responsible in collaboration with a partner (for example, provided by the publisher or dedicated editing team of the publisher in cooperation with the partner). Some codes in the section are cross-referred in other editorial content of the publisher or newsletters edited by the publisher, and there has been sufficient curation of the coupons and deals showing that content represents a differentiated, joint editorial effort between the publisher and the commercial partner. The section is easily navigable from the main page or from main sections of the main page (for example, the "Trends" section). Problems with the codes or offers provided can be reported to the publisher through an easily accessible link on the page and are treated in accordance with general publisher's contact standards.

   Unlikely to take action: even though the section is created in collaboration with a third party, the content — an organized repository of coupons and deals generally available on the market — complements and is integrated in the publication. Users are made aware of the responsible persons for it and a contact point in case of problems, in accordance with the publisher's general editorial standards.

2. **Likely to take action: unauthored affiliate article not integrated in publication**

   A globally recognized business publication hosts an article including links to a marketplace selling CBD oils. Neither the author of the article nor the responsible editor is identified, nor are there disclaimers about the commercial character of the content. The article isn't part of any of the thematic sections of the publication, and no links or menu are available to reach the article from the main page or thematic sections of the publication. While the page is made available on a portion of the publisher's main site, there is evidence that the specific article is purely duplicating the same content provided by a third-party digital marketplace illustrating such a product.

   In this case, and without prejudice to any other policy that may be applicable, because the content is unrelated to the editorial sections of the publisher, and because the presentation, UX features, the quality don't match the business publication, including appropriate disclaimer or marks of commercial character of the content, and authorship and the responsible editor are unclear, but rather content is copied from another site, we would likely take action for search results that appear outside the EEA.

3. **Unlikely to take action: authored, original, affiliate article from freelancer**

   A news site branches out to develop a new cooking section, including affiliate links to grocery stores and cookware. The content is produced by a freelancer interviewing international guest celebrity chefs, and there is evidence of editorial oversight by the host publication: for example, the site is branded consistently, contains clear statements of editorial responsibility of the news site, and the freelancer is identified as author.

   The same freelancer also provides similar content to other publications and publishers, but the selection of interviews or recipes provided is specific to the news site at stake, even if the affiliate links are similar or the same as those appearing in other publications.

   In this case, even though the content is authored by a third party also working for other websites, it's primarily unique content generated for the host site and its end users. Authorship, editorial responsibility, and affiliate links are clearly marked, and the formatting and presentation of the content are consistent with the rest of the publisher's content. It's unlikely that we'd take action in this case.

### FAQ {#site-reputation-faq}

#### Will manual action taken outside the EEA affect the ranking of my site within the EEA? {#will-manual-action-taken-outside-the-eea-affect-the-ranking-of-my-site-within-the-eea}

No. Manual actions involving the site reputation policy outside the EEA only affect results shown to users outside the EEA, and not those shown to users within the EEA. The fact that part of a site is subject to a manual action under this policy outside the EEA isn't used as a signal for ranking that content within the EEA.

There's no obligation to apply a `noindex` tag to content that is subject to a manual action outside the EEA and failure to do so isn't taken into account in ranking that content within the EEA. Nor is such failure considered an attempt to evade or circumvent this policy or a repeated violation.

#### A portion of my site was previously subject to manual action under this policy in the EEA. What happens now? {#a-portion-of-my-site-was-previously-subject-to-manual-action-under-this-policy-in-the-eea.-what-happens-now}

Google will lift all previous manual actions taken under this policy for pages appearing in search results for users in the EEA. This means that those pages will no longer be demoted or subject to any kind of manual penalty in search results shown to users in the EEA.

Going forward, those pages may be categorized as separate from the main domain and ranked on their own merits, but this isn't automatic.

Our systems ensure that pages that were previously subject to a manual action under this policy rank fairly and aren't disadvantaged. The fact that a page was previously subject to a manual action under this policy isn't used as a ranking signal when ranking that page.

#### What happens when a part of my site is categorized as separate from the main domain for being out of line with this policy? {#what-happens-when-a-part-of-my-site-is-categorized-as-separate-from-the-main-domain-for-being-out-of-line-with-this-policy}

This categorization tells our systems that the presumption that we generally apply globally — which is that individual pages (including new pages) match the overall quality of other pages on the domain — no longer applies.

This doesn't mean that the separate portion of the site immediately loses the ranking signals of the main site. Moreover, over time, our ranking systems learn to rank these parts of a site independently. This may lead to changes in the way that each part of the site ranks, including as a result of improvements in site-wide signals for one part of the site.

The fact that this categorization has been applied isn't used as a ranking signal.

#### What can I do if I disagree with the action taken on the domain? {#what-can-i-do-if-i-disagree-with-the-action-taken-on-the-domain}

For websites in the EEA, we have implemented a new reconsideration request process through which we commit to answer requests within a short timeframe and provide more details on the reasoning.

In the EEA, you can also make use of [alternative dispute resolution](https://www.cedr.com/mediation-services/schemes/platform-to-business-services/the-google-search-mediation-scheme).

## Sneaky redirects {#sneaky-redirects}

Redirecting is the act of sending a visitor to a different URL than the one they initially requested. Sneaky redirecting is the practice of doing this maliciously in order to either show users and search engines different content or show users unexpected content that doesn't fulfill their original needs. Examples of sneaky redirects include:

- Showing search engines one type of content while redirecting users to something significantly different
- Showing desktop users a normal page while redirecting mobile users to a completely different spam domain

While sneaky redirection is a type of spam, there are many legitimate, non-spam reasons to redirect one URL to another. Examples of legitimate redirects include:

- Moving your site to a new address
- Consolidating several pages into one
- Redirecting users to an internal page once they are logged in

When examining if a redirect is sneaky, consider whether or not the redirect is intended to deceive either the users or search engines. Learn more about how to appropriately [employ redirects on your site](../crawling-indexing/301-redirects.md#jslocation).

## Thin affiliation {#thin-affiliate-pages}

Thin affiliation is the practice of publishing content with product affiliate links where the product descriptions and reviews are copied directly from the original merchant without any original content or added value.

Affiliate pages can be considered thin if they are a part of a program that distributes its content across a network of affiliates without providing additional value. These sites often appear to be cookie-cutter sites or templates with the same or similar content replicated within the same site or across multiple domains or languages. If a Search results page returned several of these sites, all with the same content, thin affiliate pages would create a frustrating user experience.

Not every site that participates in an affiliate program is a thin affiliate. Good affiliate sites add value by offering meaningful content or features. Examples of good affiliate pages include offering additional information about price, original product reviews, rigorous testing and ratings, navigation of products or categories, and product comparisons.

## User-generated spam {#user-generated-spam}

User-generated spam is spammy content added to a site by users through a channel intended for user content. Often site owners are unaware of the spammy content. Examples of spammy user-generated content include:

- Spammy accounts on hosting services that anyone can register for
- Spammy posts on forum threads
- Comment spam on blogs
- Spammy files uploaded to file hosting platforms

Here are several tips on how to [prevent abuse of your site's public areas](../monitor-debug/prevent-abuse.md). Here are our tips on [fixing hacked sites](https://web.dev/articles/hacked) and avoiding being hacked.

## Other practices that can lead to demotion or removal {#other-behaviors-that-can-lead-to-demotion-or-removal}

### Legal removals {#copyright-removal-requests}

When we receive a significant volume of [valid copyright removal requests](https://support.google.com/transparencyreport/answer/7347743) involving a given site, [we are able to use that](https://search.googleblog.com/2012/08/an-update-to-our-search-algorithms.html) to demote other content from the site in our results. This way, if there is other infringing content, people are less likely to encounter it versus the original content. We apply similar demotion signals to complaints involving defamation, counterfeit goods, and court-ordered removals. In the case of child sexual abuse material (CSAM), we always remove such content when it is identified and we demote all content from sites with a significant proportion of CSAM content.

### Personal information removals {#online-harassment-removals}

If we process a significant volume of personal information removals involving a site with [exploitative removal practices](https://support.google.com/websearch/answer/9172218), we demote other content from the site in our results. [We also look to see](https://blog.google/products/search/improving-search-better-protect-people-harassment/) if the same pattern of behavior is happening with other sites and, if so, apply demotions to content on those sites. We may apply similar demotion practices for sites that receive a significant volume of removals of content involving [doxxing content](https://support.google.com/websearch/answer/9673730), [explicit personal imagery created or shared without consent](https://support.google.com/websearch/answer/6302812), or [explicit non-consensual fake content](https://support.google.com/websearch/answer/9116649).

### Policy circumvention {#policy-circumvension}

If a site continues to engage in actions intended to bypass our spam policies or [content policies for Google Search](https://support.google.com/websearch/answer/10622781), we may take appropriate action which may include restricting or removing eligibility for some of our search features (for example, Top Stories, Discover) and taking broader action in Google Search (for example, removing more sections of a site from Search results). Circumvention includes but isn't limited to:

- Using existing or creating new subdomains, subdirectories, or sites with the intention of continuing to violate our policies
- Using other methods intended to continue distributing content or engaging in a behavior that aims to violate our policies

### Scam and fraud {#scam-and-fraud}

Scam and fraud come in many forms, including but not limited to impersonating an official business or service through imposter sites, intentionally displaying false information about a business or service, or otherwise attracting users to a site on false pretenses. Using automated systems, Google seeks to identify pages with scammy or fraudulent content and prevent them from showing up in Google Search results. Examples of online scams and fraud include:

- Impersonating a well-known business or service provider to trick users into paying money to the wrong party
- Creating deceptive sites pretending to provide official customer support on behalf of a legitimate business or provide fake contact information of such business
