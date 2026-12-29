# Charging-session details in 1.8-beta.11

Session rates can be entered before or after charging, for home, commercial AC and DC. Optional receipt kWh/minutes override the observed battery/time quantity in the cost calculation. Editing the rate never discards a final receipt. Clearing the session rate restores home estimation only for Home or Unspecified AC; a labeled commercial charger requires a session rate or receipt.

## Receipt reconciliation

- Rate subtotal = entered rate × billed quantity, when entered; otherwise × estimated battery kWh or observed minutes.
- Without a receipt, estimated total = subtotal + entered one-time fee.
- With a receipt, final cost = receipt total. Taxes and other fees = receipt total − rate subtotal. This includes the entered one-time fee, which is not added again.
- A negative difference is shown as Discount / adjustment. Unknown subtotals remain unknown.
- Taxes and other fees is a calculated remainder, not proof of an itemized tax amount. Estimated quantities can include discrepancies caused by charging losses and missing readings. Billed quantities improve reconciliation.

For example, 20 kWh at $0.50/kWh produces a $10 subtotal. A $12 receipt produces $2 under Taxes and other fees, even if a $1 session fee was entered earlier. An $8 receipt produces a $2 discount/adjustment. If the receipt actually billed 22 kWh, entering that quantity changes the subtotal to $11 and the remainder to $1.

## Network names

Preset names were checked against public PlugShare pages on December 28, 2026. The product calls these ten common networks, not the ten largest or a live popularity ranking. Names: ChargePoint, Electrify America, EVgo, Tesla, Blink, EV Connect, Shell Recharge, FLO, bp pulse and IONNA. Home is separate; Other supports a custom name. Unspecified preserves unlabeled history.

Selection is manual. There is no licensed API lookup, automatic station matching, station-detail import or location upload when setting a brand. Find a charger continues to use external Google Maps and PlugShare links.

Sources:

- [PlugShare Network Support Details](https://help.plugshare.com/hc/en-us/articles/6675353697555-Network-Support-Details)
- [PlugShare map generator and public network names](https://developer.plugshare.com/embed)
- [IONNA listing on PlugShare](https://www.plugshare.com/location/618426)

History can be sorted newest, oldest or by label A–Z (newest first within a label), and filtered by Home, any preset network, Other or Unspecified. Sorting/filtering never rewrites records. A labeled commercial AC charger does not inherit a home price merely because it uses AC.

## Graphs

New charge records retain at most 240 actual Kia observations per session: timestamp, battery percentage and reported charging kW when supplied. The first observation is kept when trimming. No power is calculated from percentage changes. The 2022 Niro often reports zero power; zero is treated as unavailable.

Battery graphs can also use retained battery-log readings within the session's observed time window and at the same odometer. Session samples take precedence at duplicate timestamps. No retrospective power is invented. A chart needs two distinct readings; insufficient data is labeled explicitly. Dots mark observations, and line segments break for gaps longer than 20 minutes. Graph axes use minutes from the session's first observation, not a made-up billing start time.

## Validation

Run `node --test tests/*.test.cjs`. Coverage includes receipt differences and discounts, billed quantities, post-charge editing, cancellation/invalid input, car-switch guards, brand selection/sorting/filtering, sample capture/retention, historical fallback and graph gap splitting. Earlier charging tests and the uploaded beta 8 logo/equipment regression tests remain.

Device testing still needs to verify native table layout, chart rendering, location/app handoffs and comparisons with real charger receipts. Sparse Kia telemetry cannot provide a continuous charging curve or exact charger-meter energy.
