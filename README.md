# Niro Direct for Scriptable

A native iPhone app and home-screen widgets for a Kia Niro EV (built around a 2022 Niro EV). It talks straight to Kia Connect US. No server and no extra accounts.

## Install
1. Install **Scriptable** from the App Store.
2. Get the script onto your iPhone:
   - Open this page in Safari and tap `Niro Direct.scriptable`.
   - Tap the download icon ("Download raw file"). If you don't see it, look in the ⋯ menu.
   - Open the Files app, go to Downloads, and tap the file. If it doesn't open in Scriptable, press and hold it, tap Share, and pick Scriptable.
   - Add it, and keep the name "Niro Direct".

   **If that doesn't work:** open `Niro Direct.js` here, copy all of the code, tap + in Scriptable, paste it in, and name the script "Niro Direct".
3. Run it. Sign in with the same email and password as the Kia Access app. Kia texts or emails a one-time code; type it in. Your login lives only in your iPhone's Keychain.
4. Name your car when asked (changeable in More).

## Widgets
Add a Scriptable widget, choose "Niro Direct" as the script. Small, medium and large sizes work. Tapping opens the app.

## What the app does
Charge start/stop, lock/unlock (Face ID required on unlock), climate heat/cool/auto, accessories (defrost, heated wheel, etc.), Find my car (opens Maps), car color, light/dark widget theme, and a status view with tires, 12V, doors and cable.

"Refresh" reads Kia's saved data and does not wake the car. "Refresh from the car" wakes it and uses a little 12V battery, so use it sparingly.

## Auto climate
"Auto" checks the outside temperature (free Open-Meteo, location of the car, else your phone) and heats below your threshold, otherwise cools. Set temperatures, run time and the threshold under Climate, Auto settings.

## Calendar preheat (needs a Shortcuts automation)
iOS does not let apps run in the background, so nothing starts the car on its own. To preheat before calendar events that have an address:
1. Turn on Calendar preheat in Schedules.
2. Shortcuts, Automation, new Time of Day automation, set about 30 minutes before you usually leave. Add one automation for each departure time.
3. Action: **Run Script**, choose Niro Direct, parameter `calendar`. Turn off "Ask Before Running."

The app starts climate when an event with an address begins within your lead time (default 30 min). Tap an event in Schedules to skip it. It uses a fixed lead time, not live drive time. Set the lead time to at least your drive time plus 15 minutes.

## Other Shortcuts parameters
`lock`, `unlock`, `togglelock`, `climate`, `autoclimate`, `heat`, `cool`, `status`. A fixed departure time works the same way: a Time of Day automation that runs the script with `autoclimate`.

## Caveats
- This uses Kia's unofficial app API (the same one Kia's own app uses). Kia can change or block it at any time, and use is at your own risk.
- US accounts only. Kia US does not support horn, lights, windows or charge-port commands.
- Seat heating and some accessory fields are untested; if climate starts without them, turn the accessory off.
- Commands take 10 to 30 seconds because the car has to wake.
- The car picture is a 2019 to 2022 style Niro EV.
