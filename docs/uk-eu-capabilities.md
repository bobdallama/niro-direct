# UK/EU capabilities handoff — beta 4 test candidate

Reviewed December 29, 2026. Tracks [controls #13](https://github.com/bobdallama/niro-direct/issues/13), [widgets #15](https://github.com/bobdallama/niro-direct/issues/15), and [trip imports #16](https://github.com/bobdallama/niro-direct/issues/16).

The UK tester confirmed discovery and source readings matching Kia for their vehicle/account. Widgets and historical-trip access are new tests; neither has been verified on that device. Stable 1.8.1 is unchanged. The public beta remains 2.0-beta.3 until this candidate is approved for publication.

## Vehicle controls: access blocker

The [owner Vehicle Data API inventory](https://document.pleos.ai/en/api-reference/vehicle-data-api/intro) documents data reads, not lock, climate or charging commands. Removing UI guards cannot grant those permissions.

Pleos separately advertises doors, climate and charging through its [Brand Integrated Control API](https://pleos.ai/service-solution/pleos-fleet?locale=en-US). The [Fleet getting-started guide](https://document.pleos.ai/en/api-reference/fleet-api/getting-started) requires a usage agreement, API approval and representative-provided endpoint information. This does not establish UK private-owner Kia eligibility or pricing. Commands remain unavailable; the existing data-token allowlist and legacy-Kia isolation remain in place.

Prepared inquiry for Kia/Pleos, not sent:

> We maintain Niro Direct, an independent owner-facing Kia EV app. A UK owner has validated the Pleos My Vehicle data connection. Is approved remote control available for UK/EU private-owner vehicles, including older Kia Niro EVs? Please confirm supported countries/model years, door/climate/charging commands, commercial eligibility and fees, owner consent and authentication, quotas, command status/result reporting, sandbox access, and whether an owner-only client is permitted or a business integration is required. We need an approved specification before implementation.

## Widgets: implemented for testing

From the UK dashboard choose **More → Live widgets**. Background reads require a remembered key for the current account and explicit enablement. Select Niro Direct in the Scriptable widget. The configuration identifies one vehicle, regardless of any old US widget parameter.

Widgets show reported battery, range and charging status with their own source timestamps. Home Screen and accessory layouts use text; accessory-inline uses a single compact line. Actual layout still needs iOS testing. Tapping opens the app without sending a command.

A widget refresh authenticates, verifies consent, and reads only battery and powertrain status. A local 15-minute minimum per configuration limits repeats; iOS decides when widgets run and may refresh later. This is periodically refreshed vehicle data, not a continuous stream or a freshness guarantee. Provider quotas remain unconfirmed.

The compact cache is kept in a separate Scriptable Keychain entry. It omits GPS, raw responses, credentials and tokens. It is matched to the saved Client ID and configured VIN. Key replacement/forget removes widget configuration; auth failure or missing consent clears cache and disables reads. Failed network reads retain labelled previous data. Disabling removes widget data. An in-app refresh can update the enabled matching cache without an extra network request.

## Trip imports: implemented for testing

Open **Driving → Get trips**. Choose the last seven days, previous seven days, or a custom range of at most seven inclusive UTC calendar dates. This calls the [documented operation-data endpoint](https://document.pleos.ai/en/api-reference/vehicle-data-api/vehicle-data-api/common/get-vehicle-operation-data), not the US My Trips website.

The endpoint returns trip start timestamps, `tripLength` in milliseconds and odometer arrays in kilometres. Displayed distance is the first-to-last reported odometer span, explicitly labelled **sampled odometer change**, not a guaranteed full-trip distance. Missing, malformed or decreasing samples stay unknown. No energy, efficiency, route or per-sample timing is inferred.

Summaries are stored separately in Keychain by Client ID and VIN, deduplicated by start timestamp and limited to the latest 500. Raw driving/seatbelt/steering traces are not stored. Old account/vehicle records are not merged; legacy US trip files remain untouched. Re-imports update matching summaries. Cancellation, permission failures and empty results preserve existing summaries. Driving paginates 25 records at a time and can clear only that owner/vehicle's imported summaries.

The allowlist accepts only the exact historical GET path, valid date range and UTC query. Consent is rechecked before import. Endpoint availability and sample coverage still need the UK tester's confirmation. The official [FAQ](https://document.pleos.ai/en/api-reference/vehicle-data-api/faq) notes that data can be unavailable based on vehicle and connected-service/ePrivacy settings.

## Validation and remaining checks

147 automated tests pass. New checks cover widget enablement, cache privacy and owner isolation, time spacing, offline/auth failures and a pending-request forget race; trip units/dates, consent, deduplication and scoped storage; and actual Driving UI import/re-import behavior. Existing app regressions and package consistency still pass.

Device acceptance remains open on #15/#16. Confirm widget sizing, saved-key reconnect, revoked-key handling, background scheduling, provider quotas, historical-data availability and summaries against Kia. Do not close those issues solely because the automated tests pass.
