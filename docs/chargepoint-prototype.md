# ChargePoint read-only phone test

Experimental tester 0.2.0, December 29, 2026. Adds email-code login using the upstream Web authentication flow. Separate from the released Niro Direct 1.8-beta.12. No release version bump or changes to Kia controls/history.

## If iPhone download/import does not work

Create a new script with **+** in Scriptable, name it **ChargePoint Test**, and paste the contents of [`ChargePoint Test Launcher.js`](../testers/ChargePoint%20Test%20Launcher.js). Run it with the play button. This launcher downloads and runs the reviewed tester from a fixed commit on each launch; it does not write or rename any script files and does not modify Niro Direct. Internet access is required. ChargePoint credentials are entered only in the tester on the phone. The launcher is pinned to this prototype and does not automatically follow later branch changes.

## Run on iPhone

1. Download `testers/ChargePoint Session Test.scriptable` from this branch, open/share it to Scriptable, and import it as a separate script. Alternatively paste the complete sibling `.js` file into a new Scriptable script. It does not rename or overwrite Niro Direct.
2. Run it in Scriptable and check the menu says **Tester 0.2.0**. Select **Sign in with email code**, enter the email shown in your ChargePoint account, then enter the code ChargePoint emails you. Google-linked accounts can try this route, but whether ChargePoint permits it for that account remains unverified. Cancel the code prompt and start again to request a new code. **Sign in with password** remains available for a separate ChargePoint password; never enter your Google password. Do not send credentials, codes or session tokens to the developer/chat.
3. During charging started through your ChargePoint account, choose **Refresh sessions**, then the current session. Compare station, kWh, kW, reported amount and timestamps against ChargePoint. The tester does not start charging.
4. After charging ends, refresh and select the previously discovered session. Compare with the receipt. An idle account without previously discovered sessions is a valid empty result, not proof the connector failed.
5. If sign-in expires, sign in again to the same account; discovered IDs are retained if that login succeeds. Different accounts start with no discovered IDs. **Forget ChargePoint sign-in** removes the tester's Keychain state.

The menu shows reported graph samples as a timestamp/kW/kWh table when available. Missing values stay blank; it does not create a charge curve from battery percentages. Results are displayed only, with no automatic sharing or imports.

## Implemented scope

- Region discovery; upstream email-code send/verify and Web session exchange; the original password-login route; profile verification, active-session discovery and session-detail reads.
- Account-bound list of the ten most recently discovered session IDs. No arbitrary-ID enumeration or bulk history query.
- Delivered kWh, instantaneous kW, state, station name, start/update timestamps, reported amount/currency and receipt/payment flags where supplied.
- Zero is a valid reported value; absent, invalid and negative measurements remain unknown. Numeric currency IDs are not guessed to mean USD.
- Costs remain **reported costs**, even with receipt/payment flags. No receipt document or itemized fee endpoint is implemented; `finalTotal` intentionally remains null.
- No station start/stop commands, payment changes, shared developer credentials or server component.

## Authentication and privacy limits

This is an unofficial account client, not a ChargePoint partnership or Interconnect integration. Password authentication may be refused or require verification. The tester stops on a denial/challenge or rate limit; it does not bypass it. Email-code enrollment is now supported. It accepts the upstream send endpoint's HTTP 200/202 responses, verifies the code, exchanges only a correctly scoped auth-session cookie at the discovered ChargePoint portal, and matches the returned account ID against the driver profile. Challenges, email codes and Web auth cookies remain in memory only and are not stored in Keychain. Automatic Web session renewal is still not ported.

Passwords and email codes are used only for authentication requests and never written to storage. The session token, region/endpoints, verified account ID and discovered IDs are stored under `niro-direct.chargepoint-tester.v1` in Scriptable Keychain. The prototype stops using the token after one hour and clears it on the next launch/request after expiry, or immediately upon a 401. It does not run a background deletion timer. Forgetting removes local state; it is not server-side revocation. Logging out of Niro Direct does not remove this independent tester's credentials.

HTTP redirects are refused. Discovery endpoints must be HTTPS ChargePoint domains before any credentials are attached. Raw response bodies, tokens and account profiles are never logged, exported or shown in error messages. Station names/session times remain visible on the phone; screenshots can reveal charging habits. Credentials in Scriptable Keychain are accessible to scripts with Keychain access, so only run scripts you trust.

Manual refresh only: no promise of continuous iOS background monitoring, no automatic retries or polling. A session started through Kia Charge Pass, roaming, another driver's account, card terminal or a network app may not belong to this ChargePoint login. Network coverage must be tested rather than inferred from charger branding.

## Validation

Run `node scripts/build-chargepoint-tester.cjs` followed by `node --test tests/chargepoint*.test.cjs`.

Automated mock-transport checks cover email-code send/verify/exchange, cancellation, rejected codes, supported regions, cookie domain/path/header restrictions, profile identity mismatch, normal password login, account switching, expiry, refusal/challenge behavior, endpoint restrictions, graph normalization, the actual UI callback flow and standalone bundle equality/parsing. They do not prove live authentication works. No real account was used during development; no live sessions or receipts were validated. Before merging into the app, verify one active and completed session on a consenting account and preserve manual corrections during any future import.

## Source and license

Adapted from [mbillow/python-chargepoint](https://github.com/mbillow/python-chargepoint), MIT, Copyright (c) 2022 Marc Billow. The complete permission notice is embedded in the adapter and both standalone tester formats.

Email-code source: `web_auth.py` `d6b94920a1671929203cf7994b94b362b5fc9b29`.

Inspected blobs: `client.py` `32ef7c4e07ac7416e1b8a15bb2dd3c62c476f82f`; `session.py` `bdcd885db153609e7f812f8745e96a1fe79ba8a5`; `types.py` `cac5640509871335ec3d71710f70cc4c6b23e455`.

`integrations/chargepoint-readonly.js` is the testable adapter. `testers/chargepoint-ui.js` supplies the Scriptable UI/transport. The build script combines those into the downloadable `.js` and `.scriptable` files without dependencies.
