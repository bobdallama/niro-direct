# Niro Direct UK/EU read-only tester 0.1.0

Separate Scriptable pilot using the official Pleos Vehicle Data API for private owners. This does not change the published Niro Direct app or its existing regional work. Canada is already added to the project and is not new scope here.

## Install and connect

1. Download/import `testers/Niro Direct UK-EU Test.scriptable` into Scriptable. It appears as **Niro Direct UK-EU Test**. Run it in the app.
2. An eligible UK/European Kia owner obtains an individual **My Vehicle Data API** key through the [official Pleos instructions](https://document.pleos.ai/en/api-reference/vehicle-data-api/getting-started/for-private-users/request-my-vehicle-api-key). Select **Kia**, not Hyundai. This tester does not enroll an account or accept Kia login passwords.
3. Choose **Connect with Pleos key**. Enter the Client ID and Client Secret only on the phone. **Connect once** is the default; **Connect & remember** optionally stores that key in Scriptable Keychain. Never send the key, secret or token in chat.
4. Select a vehicle returned by that account, then **Refresh status**. Compare with the official Kia app, including the source timestamps. New vehicles linked after key issuance may require reissuing the key through Pleos; do not assume an empty list proves an app bug.
5. Switch distance units between kilometres and miles as desired. Temperature reads display in Celsius, converting a reported Fahrenheit value where necessary.

No live account was used during development. An owner account in a supported European country is required to verify this pilot. The UK is explicitly in the official country list; vehicle/model fields may differ or be null. This is not a new release of the full US/Canadian app.

## Implemented reads

- Owner token issuance and the consented vehicle list, with vehicle selection restricted to that list.
- Battery percentage, plug/charging state, AC/DC target percentages and reported minutes remaining.
- EV range, odometer, ignition/parked state, available door/hood/trunk states, climate status and temperatures.
- Location with its own source time. Coordinates are shown only after tapping **Show last reported location**. Only documented WGS84 coordinates are usable; no silent datum conversion.
- Per-endpoint availability and timestamps. The vehicle's `data.timestamp` is used, never the server response's `meta.timestamp` as a substitute. The tester labels reads older than ten minutes stale and timestamps more than two minutes ahead future; those are display rules, not API freshness guarantees.
- An optional copied diagnostic summary with an explicit field allowlist. It excludes keys, tokens, VINs, vehicle names, coordinates and raw API bodies. Copying does not send a message anywhere.

Unsupported/null values remain unknown, including zero/false handling. Distance conversion uses each endpoint's native unit. The battery-capacity field is not interpreted because the reviewed contract does not specify its unit. Charging power, session energy/cost, battery size, trip history and receipts are not reconstructed.

## Boundaries and credentials

Read-only: no lock/unlock, climate actions, charging start/stop, limit changes, vehicle wake requests or Niro Direct history imports. The route allowlist permits only the documented personal-token POST and vehicle-list/status GETs. Requests go only to `https://api.pleos.ai`, with `Brand: kia`, and refuse redirects. No secret is sent to any other service.

Access tokens and fetched results live only in memory for this run. Credentials are not persisted unless **Connect & remember** is selected; the only storage key is `niro-direct.pleos-kia-europe.tester.v1`. Changing credentials clears the old selection and result. No US/Canadian/ChargePoint settings or history keys/files are read or written. Remembered credentials are retained across a failed connection to that same key, but replacing a key clears the previous remembered key before trying the new one.

**Forget tester credentials** removes the local key and in-memory results. Server-side revocation is done in Pleos. Expired/revoked tokens stop with an error and require an explicit reconnect; no automatic login loop or background polling runs. A 401 clears the authenticated state. Individual unavailable/denied endpoints are displayed as unavailable while successful sections remain usable. A rate-limit response stops the rest of the refresh; no automatic retry is made.

A refresh rechecks the vehicle list then makes up to five sequential status reads. There is a local one-minute refresh interval to prevent accidental rapid repeats. This is not a claim about the service's permitted request quota. Account-specific polling limits, key validity and availability must be confirmed before full-app/widget integration. The first prototype is manual testing only.

Scriptable Keychain is accessible to other scripts with Keychain access: run scripts you trust. Exact location is kept out of the normal result/diagnostic report, but the user can display it on demand; avoid sharing that location screen unintentionally.

## Validation and next integration step

Build with `node scripts/build-pleos-tester.cjs`; test with `node --test tests/pleos-readonly.test.cjs`.

Tests cover owner auth/response contracts, strict read routes, error envelopes, account/vehicle isolation, consent removal, partial responses, rate limiting, source timestamps, km/mile/metre/feet conversions, unknown units/values, WGS84 handling, temperature conversion, redacted diagnostics, actual Scriptable transport/UI flow and standalone bundle consistency/parsing.

Before integrating into the main app, compare a parked reading and an active charge on a real regional account, check battery/targets/range/location timestamps and null fields, test key revocation, and confirm per-vehicle capabilities. This pilot does not promise remote controls or full regional feature parity. The existing Canadian integration can inform later common abstractions without rebuilding that support.

## Contract references

Reviewed December 29, 2026:

- [Private-owner token authentication](https://document.pleos.ai/en/api-reference/vehicle-data-api/authentication-authorization/for-private-users/get-access-token)
- [Vehicle list](https://document.pleos.ai/en/api-reference/vehicle-data-api/vehicle-data-api/for-private-users/get-vehicles)
- [Charging status](https://document.pleos.ai/en/api-reference/vehicle-data-api/vehicle-data-api/common/get-battery-charging-status)
- [Powertrain/range](https://document.pleos.ai/en/api-reference/vehicle-data-api/vehicle-data-api/common/get-powertrain-status)
- [Location](https://document.pleos.ai/en/api-reference/vehicle-data-api/vehicle-data-api/common/get-location-info)
- [Operation/odometer](https://document.pleos.ai/en/api-reference/vehicle-data-api/vehicle-data-api/common/get-vehicle-operation-status)
- [Status/climate](https://document.pleos.ai/en/api-reference/vehicle-data-api/vehicle-data-api/common/get-vehicle-status)
- [Countries and availability](https://document.pleos.ai/en/api-reference/vehicle-data-api/faq)
