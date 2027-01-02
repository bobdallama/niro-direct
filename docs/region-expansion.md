# Regional expansion evaluation for Niro Direct

Reviewed December 29, 2026, against published iPhone 1.8-beta.14. Research only: no regional account was accessed, no signup or vendor contact submitted, and no app code changed. Canada is already added to the project and is not new expansion work.

## Recommendation

Start with a separate read-only UK/Europe prototype using the official Pleos Vehicle Data API for private owners. Its country list explicitly includes the UK and numerous European countries. Keep the US connector intact. Treat remote controls as a separate, capability-gated project; the documented Vehicle Data API is a retrieval interface, not a verified replacement for Niro Direct's control endpoints.

Confidence: 90% that a read-only UK/EU prototype is technically feasible from the published contract. Model/account compatibility, data freshness, polling allowance, key lifetime and full feature parity still need live validation. This is not a claim of 90% vehicle coverage.

## Evidence by market

| Market | Inspected evidence | Assessment |
| --- | --- | --- |
| UK/Europe | Official Pleos owner-key API; upstream legacy KiaUvoApiEU and newer KiaCciApiEU/GSPA implementations | Best first read-only pilot. Backend generation and model capabilities matter for unofficial controls. |
| Canada | Existing project support; upstream also has KiaUvoApiCA with regional login/MFA/PIN and control routes | Already added. Reuse the existing implementation and keep regression coverage; do not schedule a new Canadian connector. |
| Australia/New Zealand | KiaUvoApiAU contains separate Kia AU/NZ configurations; VehicleManager routes NZ Kia through it | Plausible later phase with testers for both markets. Shared implementation does not prove identical accounts or timezones. |
| India | KiaUvoApiIN with region-specific implementation | Existing technical lead; validate electric-vehicle fields and commands, not only login/status. |
| China | KiaUvoApiCN; upstream README says Hyundai live-verified while Kia constants remain untested | Defer pending Kia-specific evidence. |
| Brazil | Region exists, but VehicleManager selects HyundaiBlueLinkApiBR | Do not advertise Kia Brazil support from the region list alone. |
| Other markets | No matching Kia connector verified in this review | Unconfirmed, not automatically unsupported. |

The upstream MIT client is unaffiliated. An implementation or feature-table checkmark is evidence of code, not a guarantee that it works on every account or car. Regional vehicle connectivity must already exist; a selector cannot retrofit a modem/subscription or move an imported car to a new backend.

## Official UK/EU path

Pleos documents private-owner API keys, issued through its own portal after manufacturer account sign-in. The private path does not require creating a business project or waiting for business API approval. Business-user integration has a different consent/onboarding process; do not embed a shared business client secret in a distributed Scriptable file.

Documented reads include battery percentage, connected/charging/fast-charging state, AC/DC target percentages, remaining charge time, location, vehicle operation and sensor status. The battery response includes its vehicle-data timestamp separately from response metadata: use the former for freshness and graphs. Fields can be null by model; preserve unknown rather than zero.

The published Vehicle Data API list reviewed here contains retrieval endpoints. No lock/unlock, climate start/stop, charging start/stop or charge-limit setter was verified in that API. A read-only mode must label targets as read-only and suppress unavailable control actions. Raw vehicle-operation data is not proof of a ready-made trip history or charger receipt API.

For Scriptable this is an ordinary HTTPS/JSON connector with an individual owner's credentials in Keychain; the Python library need not be embedded just to call the official API. Owner keys can expire or be revoked; handle renewal/re-authentication without collecting secrets in chat. Confirm applicable polling limits and retention before enabling frequent background/widget reads. No precise quota, pricing or fixed key lifetime is asserted by this review.

## Niro Direct changes required

The beta 14 file inspected in this review exposes a US API base, US login/vehicle mapping and command acknowledgments. That snapshot was not a complete inventory of regional work: Canada has already been added to the project. My Trips opens owners.kia.com and parses English MI/MPH text. Cost formatting hardcodes a dollar sign and the plan catalog targets US utilities. Temperature display already supports C/F, but that alone is not regional support.

1. **Account region/provider:** choose the account/vehicle's service region during setup, independently of current phone GPS, language or currency. A UK car visiting France should keep its UK/European account connector.
2. **Provider boundary:** normalize regional vehicle lists, state, source timestamps, location freshness and feature capabilities behind the existing UI. Unknown values stay unknown. Control success must come from region-appropriate confirmations, not a successful HTTP enqueue response.
3. **Storage isolation:** key sessions and credentials by provider + region + account + vehicle. Do not mix two regional accounts' histories merely because both are car slot 1.
4. **Units:** support miles/km, C/F and mi/kWh or kWh/100km with explicit conversions. UK users commonly need miles and C together. Do not relabel existing stored mile values as kilometres.
5. **Currency:** use explicit ISO currency per session, localized GBP/EUR/CAD/AUD/NZD/etc display and minor-unit rate entry. Europe is not one currency. Preserve historical USD records; changing a symbol must not convert an amount. Do not combine different currencies into one total without an explicit conversion design.
6. **Home pricing:** reuse Home GPS matching and estimated session graphs after regional location/timestamp normalization. Start with manual local rates; do not apply the US utility-plan list elsewhere. Low-rate windows need the home's timezone and DST handling when the phone travels.
7. **Charging/history:** region-specific charger presets and compatible search links; receipts/network sessions require separate access. Official vehicle data or an unofficial regional Kia login does not automatically grant PlugShare, Kia Charge or US Charge Pass history.
8. **Trips:** disable the US My Trips importer for other regions until a regional source is validated. Upstream European trip methods are a lead, not a drop-in replacement for the English US web parser.

These changes can preserve the approved artwork, fonts, colors and menu format. Unsupported actions should be absent or clearly read-only rather than appearing to work.

## Proposed pilot sequence

- Build a distinct UK/EU official read-only tester with individual owner credentials entered only on the phone. Validate vehicle list, SoC, AC/DC targets, plug/charging state, source time, range/odometer units and GPS.
- Compare one parked reading and one charging session against the official Kia app. Check null/stale fields, revoked/expired credentials and account isolation.
- Add locale/currency support with historical-data migration checks. Verify Home GPS estimates against manually configured local rates.
- Reuse existing Canadian support where its provider/account/unit abstractions help, while retaining its regression coverage. Evaluate AU/NZ after the UK/EU pilot. Pursue UK/EU remote controls only through an established supported client/authorized contract and live capability checks; do not bypass authentication or cryptographic protections.
- Require regional testers before claiming compatibility. No release date or full control parity promised.

## Primary sources and inspected revisions

- [Pleos overview and API list](https://document.pleos.ai/en/api-reference/vehicle-data-api/intro)
- [Pleos supported-country FAQ](https://document.pleos.ai/en/api-reference/vehicle-data-api/faq)
- [Private-owner key issuance](https://document.pleos.ai/en/api-reference/vehicle-data-api/getting-started/for-private-users/request-my-vehicle-api-key)
- [Battery charging response contract](https://document.pleos.ai/en/api-reference/vehicle-data-api/vehicle-data-api/common/get-battery-charging-status)
- [Key expiration/revocation](https://document.pleos.ai/en/api-reference/vehicle-data-api/getting-started/for-private-users/manage-my-vehicle-api-key)
- [Kia UK service FAQ](https://connect.kia.com/uk/customer-support/faq-uvo-app/)
- [Kia New Zealand service](https://www.kia.co.nz/ownership/kia-connect/)
- [Upstream regional dispatcher](https://github.com/Hyundai-Kia-Connect/hyundai_kia_connect_api/blob/master/hyundai_kia_connect_api/VehicleManager.py), blob 13fbf30c30fac070dc4007b09c0b01d12b38f07e
- [Kia EU newer implementation](https://github.com/Hyundai-Kia-Connect/hyundai_kia_connect_api/blob/master/hyundai_kia_connect_api/KiaCciApiEU.py), blob d61344d46ccebae8969fcd91fef98b1a29167400
- Canadian blob f6f73481f05507a34ac9dfb51b695440d8d6d89f; AU/NZ blob 476d568fb192b8c70f143c16b8b86ba331641124; India blob c62a871de771c620fe2b1523f07d24c815b022ff; upstream README blob 86387fff490af8db9e3429c45fc9af2d3ceb5041.
- Niro Direct beta 14 source blob f5610ebb5d4a177fa0ae103001fce79eb0d1bac9. Research does not modify it.
