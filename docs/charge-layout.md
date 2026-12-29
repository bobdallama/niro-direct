# Charge layout and Home GPS pricing — beta 14

Implements the approved Option A format while retaining the existing car artwork, palette, native typography and charge-limit controls. Released as 1.8-beta.14, based on beta 13.

## Screens

- **Idle Charge:** unchanged full car/battery header; original AC/DC steppers and notched bars, including pending edits and Save; start action when plugged in; Find a charger; two recent sessions; full-history link; Batteries and efficiency; Charging settings.
- **Active Charge:** compact battery header using the existing drawing/font/color functions; cost estimate or receipt, estimated energy and only reported power; Stop charging; session details/rate; limits link; Find a charger; two other recent sessions; full history; Batteries and efficiency; Charging settings.
- **Charging settings:** Home charger location → existing setup sheet; Electricity plan & prices → plan/price page; Low-rate hours → existing controls. Back returns to the containing settings page. **Batteries and efficiency** is a direct row above Charging settings on both idle and active Charge; it opens the existing logs/graphs/export screen and Back returns to Charge. Session details return to Charge or full history, depending on where opened.

Full history retains monthly totals, brand filters, sorting, receipt/rate edits and clear-history confirmation. Original history and battery/trip files are reused, with no destructive migration. Fonts/colors, the embedded car assets and the idle hero/limit code are regression checked against beta 13. Compact active drawing skips the car only on that screen.

## Charging graphs

Session details now open a dedicated Charging graphs page. Reported battery/power samples use 18-pixel filled markers and solid connectors in the drawing canvas; calculated energy uses 16-pixel hollow markers and round dotted connectors. A single sample still draws a marker. The existing palette remains, and gaps over 20 minutes are not joined in either style.

Calculated energy is derived only at retained battery reading times from the session's stored start percentage and stored battery size: max(0, reported SOC − start SOC) × saved pack / 100. It estimates net battery energy added, not billed charger energy. No current battery-size fallback is used for old records, no intermediate samples are inserted, and reported power is never inferred.

The graph page contains only its plots/status rows and a single How to read these graphs row. Its native alert explains the dot/line styles, gaps and reporting limitations. Back returns to the session, preserving the original session's parent history screen.

## Home rates

Home AC sessions matched using the existing saved-location radius/freshness rules use the saved home regular/low-rate prices automatically. The estimate includes the existing 12% charging-loss allowance and observation-based low-hour allocation, not a utility meter reading. A missing configured regular rate prompts for home pricing. A rate configured after a session starts can be snapshotted on its next fresh Home GPS reading; already saved snapshots stay fixed.

Manual per-session pricing takes priority over automatic home pricing. Final receipts take priority over both. Manual network/Unspecified labels remain respected. Fast charging is excluded from automatic Home matching and home pricing; a later fast classification clears an automatic Home label. Completed history is not relabeled or repriced by this change. Unlabeled legacy AC records retain their earlier pricing behavior.

## Verification

Run `node --test tests/*.test.cjs`. Tests cover idle/active ordering, nested callbacks and Back destinations, original limit Save payloads, pending edits, automatic Home costs, low-hour snapshots, later rate configuration, manual prices/receipts, late fast classification and exact preservation of the requested style code/assets. Existing trip-window and charging-history tests remain part of the suite.

Real iPhone presentation, home-location matching and Kia controls still require tester verification. The standalone ChargePoint tester is not bundled or connected to this layout.
