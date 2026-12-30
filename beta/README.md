# Niro Direct beta

Test versions of Niro Direct. They get less testing than the regular version, so something may not work, including climate starting by itself. For the regular version and all instructions, see the [main page](../README.md).

**This branch contains the 2.0 beta 5 performance test candidate.** The published beta remains **2.0 beta 4** and stable remains **1.8.1**. Artwork, typography, colors, controls and layout are preserved.

## UK/Europe widgets and trip imports (beta 4)

**More → Live widgets** enables optional background battery/range reads using a remembered Pleos key and an isolated cache. Widgets show vehicle-source times; iOS controls refresh scheduling. **Driving → Get trips** tests the official seven-day operation-data API with summaries stored separately by owner and vehicle. Sampled odometer change is not guaranteed full-trip distance. These features still need device validation; vehicle controls require separate approved access. See [the capability handoff](../docs/uk-eu-capabilities.md) and linked issues #13, #15 and #16.

## UK/Europe initial setup test (introduced in 2.0 beta 1)

Fresh installs can choose the existing Kia sign-in or the UK/Europe read-only Pleos test. Working sign-ins keep their current setup. Existing users can change connections under **More → Kia account → Account region / connection**, then close the table with X. The test accepts an owner Client ID/Secret, allows manual status reads, and preserves existing credentials, settings and history. It does not enable vehicle controls, widgets with live data, trip imports or charging-session imports for UK/Europe. Existing artwork, fonts, colors and charge-limit controls are unchanged.

See the [setup test guide](../docs/uk-eu-initial-setup.md) for importing the beta as a replacement and testing an eligible owner account. Canada is already added to the project and is not new scope in this test.

**New here?** Read the [new user guide](../GUIDE.md), with pictures.

## Install
**If your version has Beta updates under More:** turn it on there, then tap **Install**.

**If it doesn't (1.3 and older):** import `Niro Direct.scriptable` from this folder by hand this one time.
1. Open `Niro Direct.scriptable` here, download it and import it into Scriptable.
2. Delete the old "Niro Direct".
3. Rename the new one to exactly "Niro Direct", because widgets and Shortcuts find it by name.

Your Kia login and settings stay. A beta that you import by hand finds newer betas only after you turn on **Beta updates** under More.

## Charge screen layout (1.8 beta 14)

While idle, the original car artwork, fonts, colors and AC/DC limit controls remain prominent. The limit bars, unsaved indication and explicit Save action are unchanged. While charging, a compact header puts the estimated cost, energy, reported power and Stop charging first. Session details contain the charger, rate, graphs and final receipt. Limits remain one tap away.

The main Charge screen shows two recent sessions and **View all sessions**. Full history keeps monthly totals, sort/filter, receipt edits and the clear-history action. **Charging settings** now groups Home charger location, Electricity plan & prices, Low-rate hours, and Batteries and efficiency. No settings or history are deleted.

A fresh car-GPS match to the saved Home point labels an unlabeled AC session Home and uses the configured home electricity rate automatically. Home running costs are now visible on the main charging screen. Saved regular/low-rate prices and the existing 12% loss allowance apply; a manually entered session rate or receipt takes priority. No configured rate means **Set home electricity price**, not a guessed bill. Manual commercial labels, fast charging and stale/invalid GPS do not trigger a new automatic Home match.

## Charging graph styles (1.8 beta 14)

Open a session, then **Charging graphs**. Reported battery levels and charging power use larger filled dots connected by solid lines. Energy calculated from battery change uses hollow dots and dotted lines; it requires the battery size saved with the session. Only saved observation times are used. Gaps over 20 minutes stay blank, and missing power is never reconstructed. A single reported sample can still appear as a dot.

**How to read these graphs** is a separate row opening a help popup. Reported means supplied by Kia, not independently checked against a charger. Connecting lines do not prove what happened between observations. Calculated energy is an estimate of net battery energy gained from the recorded start percentage, not billed charger energy.

## Get trips window fix (1.8 beta 13)

Under **Home → Driving → Get trips → Open Kia**, the browser now opens before waiting for Kia's website to finish loading. A slow initial page no longer keeps the window hidden. The loading screen includes a retry link, and opening or reading errors show instructions for copying My Trips from Safari and using **Import trips**. Repeated taps do not open overlapping windows. Existing trips stay.

## Home charger GPS (1.8 beta 12)

Under **Charge → Charging settings**, tap **Home charger location** while parked at your home charger. Save the car's location (reported less than 10 minutes ago), or your phone's current location (GPS accuracy within 50 metres). The default matching radius is 100 metres; change it to 50, 150 or 250 metres if needed. The point is shared by your cars and stays in settings on this iPhone.

When a new Kia reading says an unlabeled AC session is charging inside this radius, its charger defaults to **Home**. A missing, stale, offline or invalid car location does not match. Fast charging is excluded, and a later fast-charge detection removes an automatic Home label. Phone location is used only for setup, never as evidence that the car is home. Brand changes, including an explicit Unspecified choice, are respected on later readings. Historical completed sessions are not relabeled.

You can disable matching or remove the saved point without changing past labels. Signing out removes the point with the other car data. This runs when the app or widget reads Kia data; it is not a background arrival geofence and does not start charging or send commands. GPS drift or nearby public AC chargers can still cause a wrong default, so check the label and use a smaller radius where needed.

## Charging costs and sessions (1.8 beta 12)

Open any past session to **Add charging rate** or **Edit charging rate**, for home, commercial AC or fast charging. The rate stays with that session and editing it keeps the final receipt total. Enter optional **billed kWh** or **billed minutes** from the receipt to use the charger's quantity rather than the battery/time estimate.

When both a rate-based subtotal and final total are available, their difference is shown as **Taxes and other fees**. This includes any entered one-time fee; it is not added again. A lower final total is shown as **Discount / adjustment**. This is a calculated receipt difference, not an itemized tax calculation. Without a billed quantity, charger losses or missing observations may also affect it.

**Charger brand** offers Home; ChargePoint, Electrify America, EVgo, Tesla, Blink, EV Connect, Shell Recharge, FLO, bp pulse and IONNA; Other with an optional name; and Unspecified. These are ten common networks whose names were checked on public PlugShare pages, not a verified top-ten ranking. Selection is manual. No station data is pulled from the licensed PlugShare API. Older records stay Unspecified until you label them; commercial AC sessions do not inherit your home rate after being labeled.

**All charging sessions** is available even with fewer than five sessions. Sort newest, oldest or by charger brand, and filter Home, any network, Other or Unspecified. Sorting only changes the view.

**Charging graphs** show saved battery-percentage readings and reported charging power when there are at least two points. New sessions retain up to 240 observations, including the first. Older sessions can use retained battery-log readings at the session's odometer; older power cannot be recovered. Zero or missing reported power is treated as unavailable, not estimated from battery gain. Dots are saved observations; lines do not cross gaps over 20 minutes. Missing data is clearly labeled.

When the Charge screen detects fast charging, tap **Enter fast-charger price**. Enter the station's price in dollars per kWh or minute, plus an optional fee charged once per session. Zero means free. The price applies only to this session. The estimate updates when new Kia readings arrive; Niro Direct does not continuously read the charger's meter or wake the car to update the price.

Tap a charging history row for the observed first/latest times, battery change, estimated energy, type, odometer and cost. **All charging sessions** opens the rest of the saved history. Enter a **final receipt total** to replace the estimate with what you actually paid, including taxes and fees. Clear that total to use the estimate again. Monthly totals include priced home and fast sessions and mark unpriced sessions.

Energy is estimated from battery percentage and battery size. Billed energy can be higher because of losses, heating and other loads. Per-minute estimates use the observed window, not exact billing time, and can include parked time. Tiered prices, idle fees and taxes are not calculated. New home sessions save their prices; old home sessions still use current settings. New sessions separate observed stops, unplugs and drives. Gaps can still hide separate charges; old records are preserved without guessing where to split them.

**Find a charger** opens Google Maps or PlugShare. Choose the car's last reported location, your phone's location, or open the service without supplying coordinates. Phone location needs Scriptable's location permission. The chosen coordinates are shared with the service when opening the link. Check compatible connectors, access, price and availability there. No API key or billing setup is needed for these links.

## Testers: please check (1.8 beta 14)
- [ ] Session → Charging graphs: check larger reported dots/solid lines and hollow calculated-energy dots/dotted lines. Open the help popup and return to the session. Missing battery size/power should stay unavailable.
- [ ] Idle: original car artwork and limit controls remain. Edit AC/DC limits, navigate away/back, then Save. Compare the values with Kia.
- [ ] Active: compare estimated cost/energy and the reported-power state. Open session details, limits and settings, and check Back returns correctly.
- [ ] At Home: save Home GPS and prices under Charging settings. Compare a matched AC session's cost with your configured rate, then test a manual rate and receipt override.
- [ ] Check two recent sessions, full history monthly totals, sorting/filtering and all nested settings. Verify earlier trips and charging records remain.
- [ ] Driving → Get trips → Open Kia shows its window promptly, including on a slow connection. Cancel and retry, then import My Trips and compare with Kia's list.
- [ ] Save Home from the car and phone while parked at the charger. Check the new AC session defaults to Home.
- [ ] Try an away session, stale GPS, fast charging near home and a manually changed brand. They should not be auto-labeled Home.
- [ ] Change the radius, disable matching and remove the point. Confirm historical labels remain.
- [ ] Open a completed AC and DC session; enter a rate and receipt total, then edit the rate and confirm the final total stays.
- [ ] Enter billed kWh/minutes and compare the subtotal and Taxes and other fees difference with the receipt. Try a lower receipt total too.
- [ ] Label Home, ChargePoint, Electrify America, IONNA and Other, then sort/filter the full history. Check old records remain Unspecified until labeled.
- [ ] Check graphs for a session with saved readings and one without. On a 2022 Niro, missing/zero reported power must remain unavailable.
Try what applies to you, with the car parked outdoors. The same list is under More, What's new.
- [ ] More: the Niro Direct logo appears at the top.
- [ ] Extra data: Equipment Kia lists still shows the heated wheel, ventilated seats and other remote features.
- [ ] Earlier betas: Check for updates offers beta 14, with login, settings and history retained.
- [ ] Start a fast charge, refresh Charge and enter the station's price. After another Kia reading, compare the estimate with the charger. Record differences in energy and cost.
- [ ] Try per-kWh, per-minute, zero/free and a one-time session fee. Cancel an edit and check the old price stays.
- [ ] Open an older session and enter its receipt total. Check the monthly total changes. Clear the receipt and check the estimate returns.
- [ ] Stop charging, refresh, then start again at the same odometer. Check a separate session appears without the previous price.
- [ ] Open each of the latest five sessions and the full history. Check Back returns to Charge and earlier records remain.
- [ ] Find a charger: try both services, car location and phone location, with and without the apps installed. Check location-denied and cancel paths too.
- [ ] With two cars, enter a price for each and confirm their histories and costs stay separate.
- [ ] Extra data, under More, Update car data: check the model, year and trim at the top match your car.
- [ ] EV6, EV9 or EV3: check the battery size under More, Car and display, then battery, range, lock, doors and charging against the car.
- [ ] EV6, EV9 or EV3, parked outdoors: try Start heat, then Start auto with a seat on, and check what the car did and how long it ran.
- [ ] Niro: everything works as before.
- [ ] Lock Screen: add circles with Parameter `lock icon` and `climate icon`. Check the symbols are easy to read and match the car.
- [ ] Charge: before plugging into Level 1, note the app's estimate, then compare it with the car's own time.
- [ ] Lock Screen: add widgets with Parameter `charge`, `climate`, `lock` and `calendar`. Check they read correctly, and that tapping each opens its screen.
- [ ] **Driving**, on Home: tap **Get trips**, open My Trips, scroll to the last trip, tap X, and compare the numbers with the website.
- [ ] Climate: if it shows **May be off by now**, tap Stop and note what the app says.
- [ ] **Batteries and efficiency**, under Charge: your earlier readings are still there.
- [ ] Start auto and each preset: the question lists the extras you turned on.
- [ ] Home: are Start, Stop, Unlock and On teal or still blue?
- [ ] Signed out: **Look around without a login**, then sign in from there.
- [ ] Extra data, under More, Update car data: compare the Kia Connect end date with the Kia app.
- [ ] One car: the app, widgets and Shortcuts still work as before.
- [ ] Charge: the time left counts down, and the notification arrives near the finish.
- [ ] Calendar climate: it starts for an event still ahead, not one already under way.
- [ ] Two or more cars: turn on **Multiple cars**, switch, and check the name, battery and history change.
- [ ] Two or more cars: standing by car 2, lock it from the app and with `lock @2`, and check car 2 locked.
- [ ] Two or more cars: set a widget's Parameter to `@2` and check it shows car 2.

## Go back
In More, tap **Beta updates** to turn it off. The app then offers to put the regular version back.

## Versions
- **2.0-beta.5**: Performance candidate: open returning Kia accounts from a validated owner/vehicle cache while refreshing; reuse rendered headers/charts and per-render data reads; coalesce status redraws. Actions stay gated until the startup refresh succeeds. Cache changes are beta-only, with the same artwork, fonts, palette, controls and layout.
- **2.0-beta.4**: UK/Europe: opt-in background status widgets with cache isolation and source timestamps; Driving imports up to seven UTC calendar days of reported Pleos trip summaries. Imports are separate by owner and vehicle; sampled odometer change is not guaranteed full-trip distance. No energy or efficiency is invented. Vehicle commands remain unavailable pending approved control API access. Tracks issues #13, #15 and #16.
- **2.0-beta.3**: UK/Europe dashboard: after owner-key sign-in, show Home, Charge, Climate and vehicle-status pages with battery, range, reported AC/DC targets, charging state, odometer, doors, temperatures and per-section source times. Unknown and unavailable values stay explicit. One initial read, then manual refresh only. More has connection tools, units, redacted diagnostics and update checking. No vehicle commands, wake, imported sessions or live widgets.
- **2.0-beta.2**: Move Batteries and efficiency directly onto the main Charge screen, above Charging settings, while idle or charging. It opens the existing battery logs, graphs and export screen; Back returns to Charge. Home GPS, electricity prices and low-rate hours remain under Charging settings. Keeps the UK/Europe read-only setup test.
- **2.0-beta.1**: First beta of 2.0, renumbered from the 1.8 beta 15 setup candidate. Adds the UK/Europe Pleos read-only test to initial setup, plus connection switching under More, Kia account. Existing sign-ins, settings and history stay. Widgets, Shortcuts, refresh links and trip imports cannot use the existing Kia connection while UK/Europe is selected. Manual status reads only; live eligible owner-account testing is still needed.
- **1.8-beta.14**: Adopt the approved idle/active Charge layout and menu nesting using the existing artwork, fonts, palette and notched limit controls. Show Home AC running costs from GPS-matched sessions and configured home rates. Preserve manual rates/receipts, original pricing estimates and complete history. Graphs now use larger reported markers/solid lines and hollow calculated-energy markers/dotted lines, on a separate screen with a help popup.
- **1.8-beta.13**: Get trips presents its browser before waiting on Kia's initial page load. Includes a loading/retry page, visible Safari import fallback errors and a repeated-tap guard. Trip parsing and saved history remain compatible. iPhone verification is still requested.
- **1.8-beta.12**: Saved Home charger GPS location, adjustable radius and automatic Home defaults for unlabeled AC charging sessions when Kia reports a recent matching car location. Manual brands stay. Missing/stale GPS and fast charging do not trigger Home labels. Setup and location stay on this iPhone.
- **1.8-beta.11**: Add or edit charging rates after a session, including home and commercial AC. Enter optional billed kWh/minutes from the receipt. The final total minus the charging subtotal appears as Taxes and other fees, or a discount/adjustment if lower. Label chargers as Home, ten common networks listed on PlugShare, or Other; sort and filter history by brand. Battery graphs use saved readings, and new sessions record reported power where available.
- **1.8-beta.10**: Combines the uploaded beta 8 with the charging additions. Restores the Niro Direct logo on More and the equipment Kia lists under Extra data. Includes fast-charger prices, receipt totals, session details and Google Maps/PlugShare links. Beta 8 and beta 9 users can update normally.
- **1.8-beta.9**: Fast-charger prices per kWh or minute, an optional session fee, cost estimates as new Kia data arrives and a final receipt total. Tappable charging sessions, full history and observed session boundaries. New home records retain their prices. Find a charger opens Google Maps or PlugShare near the car or phone. Device and real-car testing still required.
- **1.8-beta.8**: More opens with the Niro Direct logo. Extra data requests and displays Kia equipment information, including seat ventilation and heated steering-wheel support.
- **1.8-beta.7**: **NEW, untested: Kia EV6, EV9 and EV3** (US). The app reads which one you have and uses its battery size. Each shows a white photo of the car. The app asks once which battery your car has.
- **1.8-beta.6**: Simpler Lock Screen circles: set the Parameter to `lock icon` or `climate icon` for just a symbol.
- **1.8-beta.5**: **NEW: Lock Screen looks.** Set a Lock Screen widget's Parameter to `charge`, `climate`, `lock` or `calendar` for one that shows just that and opens its screen. The Charge screen estimates the Level 1 charging time before you start.
- **1.8-beta.4**: **NEW: Driving**, on Home. Get your trips from My Trips on owners.kia.com to see miles, efficiency, energy use and regeneration by week and month. Batteries and efficiency shows what the energy went on. Tap a week or month to see each trip.
- **1.8-beta.3**: When the car's report is more than 30 minutes old, climate reads May be off by now. A Stop that isn't confirmed asks the car and only reports it off when the car says so. Battery use is now called Batteries and efficiency.
- **1.8-beta.2**: The battery percent turns teal while charging, in the app and the widgets, and the Home bar is teal again. The medium and large widget bars now match the percent too.
- **1.8-beta.1**: Climate questions list what will run. The battery bar is green, amber or red like the percent, and the Start, Stop, Unlock and On links are set to teal. A low 12V battery gets its own warning on Home. You can look around with a made-up car before signing in.
- **1.7-beta.5**: Extra data (testing), under More, Update car data, shows more of what Kia sends, such as the Kia Connect dates. It does not wake the car.
- **1.7-beta.4**: **NEW: multiple cars**, off until you turn it on under More, Car and display. Not yet tried on a real two-car account. Also fixes. Calendar climate no longer starts for an event already under way. The charging notification is kept when a fast charge slows near the end, and can be turned off while offline. The time left counts down between the car's reports. An expired session renews itself in one more case. A mistyped password no longer replaces a working one, and switching accounts or signing out clears the previous car's data.
- **1.7-beta.3**: The 2023 and later car uses Kia's color names for it, and comes in Cityscape Green.
- **1.7-beta.2**: Car model, under More, Car and display. Choose 2023 and later to see the redesigned Niro EV in the app and the widgets. That picture is downloaded once and kept on your iPhone.
- **1.7-beta.1**: Charging notification, under More, Charging. It tells you when charging should be about done, going by the car's own estimate. Choose fast charging only, or all charging. It is off until you turn it on. Open the app after you plug in, so it knows.
- **1.6-beta.4**: Takes out Driving on Home and the calendar climate check for it. The car doesn't report to Kia by itself during a drive, so neither worked reliably.
- **1.6-beta.3**: The charging time left now comes from the car, so it is right on a fast charger too. Fast charges are no longer counted as home charging. It also shows the charging level, 1, 2 or 3. Level 1 and 2 are worked out from the time left. Adds a note to the setup guide. If a Lock Screen widget still looks old after an update, remove it and add it again.
- **1.6-beta.2**: Home shows Driving when the car's last report, up to 10 minutes old, says it is being driven. Calendar climate doesn't start if a report like that says you are already driving. The car doesn't report all the time, so both can miss a drive. Neither wakes the car. The Lock Screen circle has a thicker ring, the size of Apple's battery circles, with the car from the logo instead of the percent. A bolt in the ring means it is charging.
- **1.6-beta.1**: Setup guide, under More, with the steps for widgets, calendar climate, walk-away lock and Face ID in one place. It opens by itself after you first sign in. Importing the script again no longer leaves you with two to sort out: open the new copy, and it offers to replace the old one. On Home, pills with nothing to report fade into the background, so the ones that matter stand out.
- **1.5.2-beta.1**: Fixes the Climate button on the classic and car widgets, which started climate as soon as you tapped it. Every widget button now opens its screen in the app, and nothing is sent until you choose it there. The Lock Screen circle shows the battery percent, and the rectangle shows problems on their own line. The small widget shows your range. The medium and large widgets show low tires, open doors and a low 12V battery in words, plus the charging time left. The classic and car widgets use the car color you chose.
- **1.5.1-beta.1**: Safety: climate only starts if Kia lists your car as fully electric. On a hybrid it could run the gas engine, which is dangerous in a closed garage. This covers the app, calendar climate and Shortcuts. Nothing changes for a Niro EV.
- **1.5-beta.4**: Battery use, under Charge, logs and charts the main and 12V batteries, estimates efficiency over about the last 100 miles, and saves the log as a text file. Home shows a leaf when efficiency is above 3.8 mi/kWh. The log stays on your iPhone and starts with this version. Fixes ABRP saying it could not calculate a plan: it now looks up the event's address and starts from your iPhone's location, and the car's location is no longer sent.
- **1.5-beta.3**: Adds ABRP (A Better Routeplanner) as a maps app under More. Tapping an event plans the drive with charging stops, starting from the car's last location, which is sent to ABRP with the event's address. Find my car uses Apple Maps when ABRP is chosen.
- **1.5-beta.2**: Find my plan, under Charge, Low-rate hours, fills in the hours and prices for plans from more than 50 US power companies. Prices can be out of date, so compare them with your bill. The list comes from the public OpenEI U.S. Utility Rate Database.
- **1.5-beta.1**: Climate presets: save the current settings under a name and start them from Climate. Charging history under Charge estimates energy per month, and the cost once you enter your electricity price. Low-rate hours, for plans with cheaper times of day, warn before charging at the regular rate and count toward the cost. Warns when a low 12V battery may stop calendar climate, and when an event may be too far for your range (needs drive times from the climate shortcut).
- **1.4-beta.3**: Adds the calendar climate shortcut and its 15-minute timer from inside the app (More, Calendar climate), so you no longer build them by hand. The timer's times arrive switched off: turn on the ones around when you leave. Sections close again when you go to another screen. What's new, under More, shows the changes in the version you have.
- **1.4-beta.2**: Looks for a new version each time you open the app, and shows it on Home and under More. Only a major version, such as 2.0, also pops up, once. Nothing installs until you tap it. Widgets and Shortcuts never check.
- **1.4-beta.1**: Sections on Home, Climate and Schedules open and close when you tap their title. Closed titles show the main details, and Car status opens by itself when something is wrong. Schedules shows Calendar climate once. Adds Beta updates under More.
