# UK/Europe dashboard — 2.0-beta.3 candidate

The UK tester reported that owner-key sign-in, vehicle discovery and refreshed values matched the Kia app. This is owner-reported validation of that account and vehicle, not a claim of all-region compatibility. The new dashboard presentation still needs on-device testing.

The beta now brings the same Pleos connection into Niro Direct's normal table-based app layout, using the existing palette and system fonts. Stable 1.8.1 and the existing Kia account flow are unchanged.

## Connect

Choose UK/Europe during initial setup, or use More → Kia account → Account region / connection from the existing app. Enter a Pleos Client ID and Client Secret on the phone. A remembered key from the standalone test can be reused; the app never asks for a Kia password for this provider.

With one consented vehicle, the app selects it automatically. With several, choose a returned vehicle. A remembered key reconnects on reopening; connection-only credentials are not saved. Connection tools still offer the original tester menu for changing the key, choosing a different vehicle or forgetting credentials. After changing vehicle/key, old readings are cleared.

## Screens

| Screen | Reported data and available actions |
| --- | --- |
| Home | Battery, EV range, charging and plug state, odometer, outside temperature; links to Charge, Climate, Vehicle status and More. |
| Charge | Charging state, plug, AC/DC targets and reported remaining minutes. Targets are values, not editable controls. |
| Climate | Reported climate state, cabin target and outside temperature, when supplied. |
| Vehicle status | Each door, hood/trunk, ignition, parked state, odometer and location availability. Coordinates appear only after an explicit tap; no map opens. |
| More | Connection tools, account-region switch, km/miles display, per-section data times, redacted diagnostics and beta update checking. |

The existing white Niro illustration appears only when Pleos identifies a Niro in its model field. Otherwise the app shows its logo. Artwork does not infer the vehicle's actual color or trim.

The table opens promptly and starts one initial status refresh after connection. Further reads require tapping Refresh. There is no timer, wake command or background polling; the adapter retains its one-minute refresh interval. Closing the table clears its token and stops later requests from using it. Late responses cannot redraw a closed table.

Every section shows its own vehicle timestamp and recent/stale/future/unknown state. Fetch time is separate. Unknown values remain unknown; a closed door does not mean locked. Partial endpoint failures do not reuse earlier values for that endpoint. A failed refresh labels retained previous readings, and an authentication failure clears them and requires reconnecting.

This dashboard does not expose lock/unlock, climate start/stop, charging start/stop, limit edits, vehicle wake, trip imports, session imports, charging cost estimates, battery-history charts or live widgets for UK/Europe. It does not read or merge legacy account files, prices or charging history. Widget and Shortcut guards remain in place, as does the transport-level block on the existing Kia connection.

## Device checks

1. Import the candidate as Niro Direct, using the existing replacement prompt if Scriptable numbers the copy.
2. Connect using the tested key, compare Home/Charge/Climate/status with Kia, and check individual source times.
3. Close and reopen; check remembered-key reconnect and km/miles display. With multiple vehicles, check the selected name and values.
4. Try Connection tools, reconnect, account-region switching, cancellation and a revoked/expired key. Existing account settings/history must remain intact.
5. Test a failed refresh, unavailable field and closing during a pending request. No old reading should masquerade as fresh.

Automated validation: `node scripts/build-pleos-tester.cjs`, `node scripts/embed-pleos-in-app.cjs`, and `node --test tests/*.test.cjs` pass 135 tests, including 11 new dashboard/model/UI cases. No iOS render or live dashboard request was performed during development.
