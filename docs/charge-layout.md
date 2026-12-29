# Charge layout and Home GPS pricing — beta 14 candidate

Implements the approved Option A format while retaining the existing car artwork, palette, native typography and charge-limit controls. This is a test build based on published beta 13, not an automatic-update release yet.

## Screens

- **Idle Charge:** unchanged full car/battery header; original AC/DC steppers and notched bars, including pending edits and Save; start action when plugged in; Find a charger; two recent sessions; full-history link; Charging settings.
- **Active Charge:** compact battery header using the existing drawing/font/color functions; cost estimate or receipt, estimated energy and only reported power; Stop charging; session details/rate; limits link; Find a charger; two other recent sessions; full history and settings.
- **Charging settings:** Home charger location → existing setup sheet; Electricity plan & prices → plan/price page; Low-rate hours → existing controls; Batteries and efficiency → existing logs/graphs/export. Back returns to the containing settings page. Session details return to Charge or full history, depending on where opened.

Full history retains monthly totals, brand filters, sorting, receipt/rate edits and clear-history confirmation. Original history and battery/trip files are reused, with no destructive migration. Fonts/colors, the embedded car assets and the idle hero/limit code are regression checked against beta 13. Compact active drawing skips the car only on that screen.

## Home rates

Home AC sessions matched using the existing saved-location radius/freshness rules use the saved home regular/low-rate prices automatically. The estimate includes the existing 12% charging-loss allowance and observation-based low-hour allocation, not a utility meter reading. A missing configured regular rate prompts for home pricing. A rate configured after a session starts can be snapshotted on its next fresh Home GPS reading; already saved snapshots stay fixed.

Manual per-session pricing takes priority over automatic home pricing. Final receipts take priority over both. Manual network/Unspecified labels remain respected. Fast charging is excluded from automatic Home matching and home pricing; a later fast classification clears an automatic Home label. Completed history is not relabeled or repriced by this change. Unlabeled legacy AC records retain their earlier pricing behavior.

## Verification

Run `node --test tests/*.test.cjs`. Tests cover idle/active ordering, nested callbacks and Back destinations, original limit Save payloads, pending edits, automatic Home costs, low-hour snapshots, later rate configuration, manual prices/receipts, late fast classification and exact preservation of the requested style code/assets. Existing trip-window and charging-history tests remain part of the suite.

Real iPhone presentation, home-location matching and Kia controls still require tester verification. The standalone ChargePoint tester is not bundled or connected to this layout.
