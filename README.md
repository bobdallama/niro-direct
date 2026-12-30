![Niro Direct: unofficial app for the Kia Niro EV](images/niro-direct-logo.png)

# Niro Direct for Scriptable

An iPhone app and widgets that run in [Scriptable](https://apps.apple.com/us/app/scriptable/id1405459188), a free app from the App Store, for the Kia Niro EV (built around a 2022 Niro EV). It talks straight to Kia Connect US. No server and no extra accounts.

**For the Niro EV only.** Please don't use this with the hybrid or plug-in hybrid. It hasn't been tested with them, and starting climate could run the gas engine, which is dangerous in a closed garage.

**Current stable release: 1.8.1**. **Current beta: 2.0 beta 5**, with the UK/Europe dashboard, optional live-data widgets and trip-summary imports. Both move Batteries and efficiency directly onto the Charge screen. Existing sign-ins, settings and charging history stay when updating.

**New here?** Read the [new user guide](GUIDE.md), with pictures. The guide covers stable 1.8.1; older preview images may show the previous menu arrangement.

## Install
You need an iPhone and a US Kia account with Kia Connect turned on. It takes about 5 minutes.
1. Install **Scriptable** from the App Store.
2. Copy this code. On GitHub, tap the copy button in its corner.
   ```js
   const r = new Request("https://raw.githubusercontent.com/bobdallama/niro-direct/main/Niro%20Direct.js");
   const code = await r.loadString(), me = module.filename, to = me.replace(/[^/]+$/, "Niro Direct.js");
   const ok = r.response.statusCode === 200 && /Script\.complete\(\);\s*$/.test(code);
   let fm = FileManager.local();
   if (fm.isFileStoredIniCloud(me)) fm = FileManager.iCloud();
   if (ok) fm.writeString(to, code);
   const a = new Alert();
   a.title = ok ? "Niro Direct is installed" : "The download failed";
   a.message = ok ? "Go back to your scripts and open Niro Direct." : "Nothing was changed. Try again later.";
   a.addAction("OK");
   await a.presentAlert();
   if (ok && me !== to) fm.remove(me);
   ```
3. Open Scriptable, tap **+**, paste the code, and tap the play button. It downloads Niro Direct from this page, then removes itself.
4. Go back to your list of scripts and open **Niro Direct**. Sign in with the same email and password as the Kia Access app. Kia texts or emails a one-time code; type it in. Your login lives only in your iPhone's Keychain.
5. Name your car when asked. You can change it later under More.

**If that doesn't work:** open `Niro Direct.scriptable` here in Safari and tap the download icon ("Download raw file"; it may be in the ⋯ menu). In the Files app, go to Downloads and tap the file. If it doesn't open in Scriptable, press and hold it, tap Share, and pick Scriptable. Keep the name "Niro Direct".

## Update
Open **More**, tap **Check for updates**, then **Install**. Close the app and open it again. The app also looks for a new version each time you open it and shows it on Home. Nothing installs until you tap it, and widgets and Shortcuts never check.

For version 1.2 and older, or if that fails, repeat steps 2 and 3 above. That replaces the old version and keeps the name, so widgets and Shortcuts keep working.

Your Kia login and settings are kept in the iPhone's Keychain, not in the script, so they stay.

## Beta versions

Beta 5 adds validated saved-data startup, reused graphics and fewer repeated UI reads/redraws, with the same artwork, fonts, colors and layout. See the [performance notes](docs/beta-ui-performance.md).
New features are tried out in betas first. They get less testing, so something may not work. To get **2.0 beta 5**, open **More** and turn on **Beta updates**, then install the offered update. Turn it off there to go back to stable **1.8.1**. Version 1.3 and older do not have this setting, so install the current stable release first. Notes for each beta are in the [beta folder](beta).

The 2.0 beta adds the official Pleos UK/Europe read-only test to initial setup, using an eligible owner's Client ID and Client Secret. Working existing sign-ins skip the new picker. This test has manual status reads only; vehicle controls, live widgets, trip imports and charging-session imports are unavailable for that connection. See the [UK/Europe setup guide](docs/uk-eu-initial-setup.md).

## Android
The Android app is its own project: [niro-direct-android](https://github.com/bobdallama/niro-direct-android). It is an early test version for US and Canadian accounts, and its basic commands work on a real car.

## Versions
Your version is at the bottom of **More**. If no version shows there, you have 1.0 or older.

- **1.8.1**: Move Batteries and efficiency out of Charging settings to the main Charge screen, directly above Charging settings, while idle or charging. Tapping opens the existing battery logs, graphs and export screen; Back returns to Charge. Existing artwork, controls and saved data stay.
- **1.8**: Promotes 1.8 beta 14 to stable. Adds the compact idle/active Charge layout while preserving the car artwork and charge-limit controls; charging rates and receipt totals, taxes/fees, charger labels and sorting; GPS-matched Home rates; charging graphs with reported versus calculated markers, solid/dotted lines and a separate help popup; Google Maps/PlugShare charger links; and the Get trips window fix. Includes the earlier 1.8 beta improvements for imported trips, Lock Screen looks, charging notifications, car models and multiple-car settings. Existing login, settings and history stay. UK/Europe setup is in the separate 2.0 beta.
- **1.6**: The charging time left now comes from the car, so it is right on a fast charger too, and fast charges are no longer counted as home charging. Shows the charging level, 1, 2 or 3. New Lock Screen circle: a thicker ring the size of Apple's battery circles, with the car from the logo and a bolt while charging. A setup guide under More, with the steps for widgets, calendar climate, walk-away lock and Face ID. On Home, pills with nothing to report fade into the background. If you import the script again, the new copy offers to replace the old one. If a Lock Screen widget still looks old after the update, remove it and add it again.
- **1.5.2**: Fixes the Climate button on the classic and car widgets, which started climate as soon as you tapped it. Every widget button now opens its screen in the app, and nothing is sent until you choose it there. The Lock Screen circle shows the battery percent, and the rectangle shows problems on their own line. The small widget shows your range. The medium and large widgets show low tires, open doors and a low 12V battery in words, plus the charging time left. The classic and car widgets use the car color you chose.
- **1.5.1**: Safety: climate only starts if Kia lists your car as fully electric. On a hybrid it could run the gas engine, which is dangerous in a closed garage. This covers the app, calendar climate and Shortcuts. Nothing changes for a Niro EV.
- **1.5**: Climate presets. Charging history with energy and cost per month. Low-rate hours, with Find my plan for more than 50 US power companies. Battery use, with your estimated efficiency and a log you can save. ABRP as a maps app. Warnings when the 12V battery is low, when an event may be too far for your range, and before charging at the regular rate. Get the calendar climate shortcuts from inside the app. Sections open and close when you tap their title. Looks for new versions when you open it, and can get betas. Includes everything from the 1.4 betas. Your login and settings stay.
- **1.3**: Next service is back on Home, with the miles left from Kia. New versions can be installed inside the app (More, **Check for updates**). Adds steps for walk-away lock. Settings under More are grouped: tap a title to open or close it. Each screen opens at the top.
- **1.2**: Home shows the outside temperature where the car last was, next to Climate. It is a weather forecast, not a reading from the car.
- **1.1**: Fixes calendar climate failing with "Kia sent no vehicle data" after Kia's sign-in expires, and tries again on the next run if a start fails. Choose Apple Maps, Google Maps or Waze for event directions and Find my car (More, **Maps app**). Charge limits have − and + buttons, and their bars run from 0 to 100%. The battery and charge limit bars should no longer shrink on some iPhones. The version number shows under More.
- **1.0**: First numbered version.

## Widgets
Add a Scriptable widget, choose "Niro Direct" as the script. Small, medium and large sizes work. Tapping opens the app.

If a Lock Screen widget still looks old after an update, remove it and add it again. iOS can keep showing the old picture.

## What the app does
Charge start/stop, lock/unlock (unlock works only inside the app and asks you to confirm), climate heat/cool/auto, accessories (defrost, heated wheel, etc.), Find my car (opens your maps app), car color, light/dark widget theme, and a status view with tires, 12V, doors and cable.

"Refresh" reads Kia's saved data and does not wake the car. "Refresh from the car" wakes it and uses a little 12V battery, so use it sparingly.

## Presets
Set the temperatures, run time and accessories the way you want them, then save them under a name in **Climate**, **Presets**. Tap a preset to start it.

## Charging and battery
All of this is under **Charge**, and it stays on your iPhone. It starts recording once you have version 1.5 (or a beta that had it), and only when the app or a widget reads new data from Kia.
- **Charging history** shows the two latest sessions and **View all sessions**, with monthly totals and charger-brand sorting/filtering. Tap a session to enter a per-kWh/per-minute rate or final receipt total, label the charger, and view graphs when readings exist. The receipt difference is shown as taxes/fees or a discount. Energy and running costs remain estimates.
- **Charging settings → Home charger location** saves a GPS location for Home AC charging. Recent matching vehicle locations use saved home rates unless the session has an entered rate or receipt. **Electricity plan & prices** holds those rates.
- **Charging settings → Low-rate hours** is for plans with cheaper times of day. Enter the hours and prices yourself, or use **Find my plan**, which has plans from more than 50 US power companies. Prices can be out of date, so compare them with your bill. The app warns you before charging at the regular rate, but it does not wait for the cheaper hours. To charge only then, set a schedule in the car.
- **Batteries and efficiency**, directly on the Charge screen, charts the main and 12V batteries and estimates your efficiency over about the last 100 miles. It can save the log as a text file. Home shows a leaf when efficiency is above 3.8 mi/kWh.
- **Find a charger** opens Google Maps or PlugShare. These are links; no charger account or session data is imported.

The plan list comes from the public OpenEI U.S. Utility Rate Database.

## Auto climate
"Auto" checks the outside temperature (free Open-Meteo, location of the car, else your phone, rounded to about half a mile) and heats below your threshold, otherwise cools. Set temperatures, run time and the threshold under Climate, Auto settings. To use °C instead of °F, go to More, Temperature. Opening the app also asks Open-Meteo for the temperature at the car's last location, to show it on Home.

Turn on **Skip when mild** there to keep automations from starting the car when the outside temperature is within a range you set (50 to 70°F to begin with). It applies to `autoclimate` and calendar climate. The Start auto button and the `climate` command always run.

## Calendar climate (needs a Shortcuts automation)
iOS does not let apps run in the background, so nothing starts the car on its own. To warm or cool the car before calendar events that have an address:
1. Turn on Calendar climate in Schedules. **Open Shortcuts** (More, Calendar climate) takes you to the Shortcuts app for the next steps.
2. Shortcuts, Automation, new Time of Day automation, set about 30 minutes before you usually leave. Add one automation for each departure time.
3. Action: **Run Script**, choose Niro Direct, text `calendar` (see below). Choose **Run Immediately**, or turn off "Ask Before Running" on older iOS versions.

**Sending text to the script:** tap the arrow on the Run Script action, set **Input Type** to **Text** and type the word. Older Scriptable versions have a **Parameter** field instead. Turn **Show When Run** and **Open When Run** off so it can run in the background, and turn **Allow Long Running** on for anything that starts or locks the car, because Kia can take up to 40 seconds to answer. Leave it off for `nextaddress`, or a "Running script" banner appears on every run.

The app starts climate when an event with an address begins within your lead time (default 30 min). In Schedules, tap an event for driving directions (More, **Maps app** switches between Apple Maps, Google Maps, Waze and ABRP, which plans the drive with charging stops), or tap Active next to it to skip it. Home shows the next event with an address, even if you skipped it, with the start and leave times once Shortcuts has sent a drive time, and tapping On or Off there switches calendar climate. Go to More, Calendars to choose which calendars are used (all are on to begin with). On its own, it uses a fixed lead time, not live drive time. Set the lead time (More, **Start before the event**) to at least your drive time plus 15 minutes.

### Optional: use the drive time from Apple Maps
Instead of a fixed lead time, Shortcuts can look up the drive and the app starts climate when it is nearly time to leave.

**Ready-made shortcuts.** Your script must be named exactly "Niro Direct". Get these in the app under More, Calendar climate, or open them here on your iPhone, in this order:
1. [Niro Auto Climate](https://www.icloud.com/shortcuts/69114793349e40d1a1b09e9c9f9ae301): looks up the drive and starts climate. After adding it, run it once and allow what it asks for.
2. [Run Every 15 Minutes](https://www.icloud.com/shortcuts/6666ff5a41b94062a133c28fffc5f514): runs the first one at the times you choose. It needs iOS 27, because older versions cannot share the times. It has every 15 minutes of the day, and **all of them arrive switched off**. Turn on **Enabled** only for the times around when you leave, and leave Notify off. To leave at about 8:00, turn on 7:30, 7:45 and 8:00. You can ignore or delete the rest.

If a step has lost its script or shortcut, tap it and pick Niro Direct or Niro Auto Climate again. Then skip to the paragraph after the steps below.

**Or build it yourself.** Make a shortcut with these actions:
1. **Run Script**: Niro Direct, text `nextaddress`. This returns the address of your next event in the next 6 hours, which covers drives up to about 5½ hours. Turn **Allow Long Running** off for this step.
2. **If** the Script Result **has any value**. Put steps 3 and 4 between If and Otherwise. If it shows "File Size", tap that and change the type to Text.
3. **Get Travel Time**: driving, from Current Location to the Script Result.
4. **Run Script**: Niro Direct, text `calendar`, a space, then the Travel Time variable (for example `calendar 25 min`). Turn **Allow Long Running** on for this step.

Then add Time of Day automations that run this shortcut every 15 or 30 minutes around the times you usually leave, set to run immediately. Under More, Calendar climate, set **Automations run every** to match, or some trips will be missed. Start with a run 15 or 30 minutes before the earliest you would leave. The first run for an event sends a notification with the drive time and when climate can start, and Schedules shows them under the event. A Focus such as Do Not Disturb hides the notification unless you allow Scriptable in it. The app then starts climate within about 15 minutes (or 30, if you chose that) of when you need to leave. It may run climate longer than your set run time so the car stays warm or cool until you leave (30 minutes at most). The drive is measured from your phone, not the car.

## Other Shortcuts commands
Send any of these as the text: `lock`, `togglelock` (only locks), `climate`, `autoclimate`, `heat`, `cool`, `status`. A fixed departure time works the same way: a Time of Day automation that runs the script with `autoclimate`.

## Walk-away lock
Locks the car after your iPhone disconnects from it. In Shortcuts, tap **Automation**, then **+**:
1. Choose **CarPlay**, or **Bluetooth** and pick your car.
2. Turn on **Is Disconnected**, turn off **Is Connected**, and choose **Run Immediately**.
3. Add a **Wait** action and set it to 60 seconds, so you have time to get out and close the doors.
4. Add **Run Script** from Scriptable. Pick Niro Direct and enter the text `lock`.

**This can lock your keys in the car.** Kia does not check where they are, so take them with you. It also locks if someone is still inside. You get a notification with the result. If it says the car did not lock, check it yourself.

## Unlocking and Face ID
Shortcuts and links cannot unlock the car. Unlocking works only inside the app, after a confirmation. The app does not ask for Face ID itself. To require it, use the iPhone's own app lock (iOS 18 or later): touch and hold the Scriptable icon and choose **Require Face ID**. This locks all of Scriptable, so check afterward that your widgets and automations still work.

## Caveats
- This uses Kia's unofficial app API (the same one Kia's own app uses). Kia can change or block it at any time, and use is at your own risk.
- US accounts only. Kia US does not support horn, lights, windows or charge-port commands.
- Seat heating and some accessory fields are untested; if climate starts without them, turn the accessory off.
- Commands take 10 to 30 seconds because the car has to wake.
- The car picture is a 2019 to 2022 style Niro EV.

## Picture credits
The 2023 and later car pictures are based on ["2023 KIA Niro 3 EV - 68kWh (201PS) Electric - Infra Red - 04-2024, Front"](https://commons.wikimedia.org/wiki/File:2023_KIA_Niro_3_EV_-_68kWh_(201PS)_Electric_-_Infra_Red_-_04-2024,_Front.jpg) by Harvey Bold, used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: cut out, flipped, license plates removed, windows darkened, recolored and made smaller. These pictures stay under CC BY 4.0.

## Donate
<a href="https://ko-fi.com/bobdallama"><img src="images/ko-fi-button.png" alt="Buy me a Ko-fi 🙂" height="48"></a>

Please don't feel you have to. The apps are free, and every feature works the same either way.

