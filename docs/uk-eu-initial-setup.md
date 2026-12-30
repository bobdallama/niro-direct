# UK/Europe setup — 2.0-beta.3

For the **beta 4 test candidate**, optional live-data widgets and Pleos trip-summary imports are described in [the capability handoff](uk-eu-capabilities.md). The dashboard/connection instructions below describe their beta 3 foundation. Controls remain unavailable.

This beta incorporates the official Pleos read-only test into Niro Direct. It runs on the 2.0 beta channel and is not a full European dashboard. Existing car artwork, fonts, colors, charging controls and session history remain as in beta 14 for the existing connection.

## Setup

Fresh installs choose **Kia Access / existing setup** or **UK/Europe — read-only test**. Choose the service for the Kia account, not the phone’s GPS location. Working existing sign-ins skip this new picker. This does not add or replace Canadian support.

UK/Europe opens the embedded test and prompts for a Pleos owner **Client ID** and **Client Secret**, not a Kia password. The owner can connect once or explicitly remember the key in a separate Scriptable Keychain entry. The token and fetched readings remain in memory. The existing standalone tester’s remembered key can also be reused.

The dashboard selects a single returned vehicle automatically, or asks you to choose from several. It opens Home with one initial status read. Later reads require tapping **Refresh**. Results include battery and charging status, reported AC/DC targets, remaining time, EV range, odometer, doors, climate, location availability and source timestamps when supplied. Unsupported values remain unknown. No periodic polling, vehicle wake, commands, price calculation or history import is provided by this test. See the [dashboard guide](uk-eu-dashboard.md).

The existing app exposes the picker under **More → Kia account → Account region / connection**. Close the current table with X to finish switching. The UK/Europe menu has **Change account region** to return. Switching connections preserves existing settings, credentials and history; it does not merge vehicle data across accounts.

## Install and safety checks

Import the beta `.scriptable` package as Niro Direct. If Scriptable numbers the imported copy, run it and use the existing replacement prompt so widgets and Shortcuts point to the updated script. A separate older copy cannot apply the new connection guard.

With UK/Europe selected in the updated script, widgets show a read-only placeholder. Shortcuts, refresh URLs and trip imports return an explanation without accessing the existing Kia connection. The central existing Kia transport also refuses requests while UK/Europe is selected.

The stable 1.8 release promotes beta 14; this UK/Europe integration remains on the 2.0 beta channel. A UK tester reported successful vehicle discovery and values matching the Kia app. The new dashboard presentation still needs on-device validation. Eligibility and available fields must be confirmed per account; this build does not promise support for all European countries or vehicles. See [the tester guide](uk-eu-readonly-tester.md) for API sources, data limits and key instructions.

## Validation

Run `node scripts/build-pleos-tester.cjs`, `node scripts/embed-pleos-in-app.cjs`, then `node --test tests/*.test.cjs`. Tests cover onboarding and cancellation, preserving existing accounts, deferred connection switching, widget/Shortcut/import isolation, embedded UI, package consistency and the existing app regressions. On-device import, initial setup and live owner-key results still need confirmation.
