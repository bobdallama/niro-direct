# Niro Direct: new user guide

For stable version 1.8.1, based on the 1.8 release. Screenshots are older previews with made-up data; the current charging layout and menu nesting can differ. The separate 2.0 beta adds a UK/Europe read-only setup test, described in its [setup guide](docs/uk-eu-initial-setup.md).

## What Niro Direct is

Niro Direct is an unofficial app and set of widgets for the Kia Niro EV in the US. It runs inside the free Scriptable app on an iPhone and talks to the same Kia Connect service as Kia’s own app. Kia did not make it, and Kia can change that service at any time.

You need:

- An iPhone with [Scriptable](https://apps.apple.com/app/scriptable/id1405459188) installed
- A Kia Niro EV with a working Kia Connect account (email and password)
- A way to receive Kia’s one-time sign-in code

## Install and first sign-in

This guide describes stable 1.8.1. Beta updates are optional.

1. Install Scriptable from the App Store.
2. Open the [Niro Direct page on GitHub](https://github.com/bobdallama/niro-direct) and follow its install steps. Keep the script name exactly **Niro Direct**, because widgets and shortcuts find it by name.
3. Open Niro Direct. **Sign in to Kia**.
4. Enter the email and password you use for Kia’s app. Pick text or email for the one-time code, then enter it.
5. Name your car. The **Setup guide** then opens; everything in it is optional.
6. With no login saved, you can also look around using a made-up car; it sends nothing. For the UK/Europe read-only setup test, optionally turn on **More → Beta updates** and install **2.0 beta 2**. Close and reopen after installing. Existing users find the region choice under **More → Kia account → Account region / connection**.

> ⚠️ The app has no Face ID or passcode of its own. Anyone holding your unlocked iPhone can unlock the car. On iOS 18 or later, touch and hold the Scriptable icon and choose **Require Face ID**. Check your widgets and automations afterward.

## Home screen

Home shows the car at a glance, and you tap a row to open more. There is no tab bar; use **‹ Back** to return.

At the top are the battery percent, range, when Kia was last updated, and a picture of the car. Its labels show doors, hood, trunk, locks, tires, 12V battery and charging. The percent and bar are teal while charging, otherwise green, amber (40% or less) or red (20% or less).

<p>
<img src="images/guide/home.png" alt="Home screen" width="300">
</p>

| Row | What it shows | What you can do |
| --- | --- | --- |
| Low 12V warning | Appears below 50% | Read what it means |
| Charge | Unplugged, plugged in or charging | **Start** or **Stop**; tap for charging details |
| Climate | Off, on, or May be off by now, plus outside weather | **Start** (auto) or **Stop**; tap for all options |
| Lock | Locked or unlocked | **Lock** or **Unlock**; tap for doors and Find my car |
| Schedules | Next calendar event | **On** or **Off** for calendar climate; tap for events |
| Car status | Tires, cable, 12V battery, fault codes | Tap to open |
| Mileage and service | Odometer, next service, recent efficiency | Tap to open |
| Driving | Your imported trips | Tap to open |
| More | Settings and account | Tap to open |

**Refresh**, at the bottom, reads what Kia has saved and does not wake the car. To ask the car itself, use **More**, **Update car data**, **Refresh from the car**. That wakes it and uses a little 12V battery, so use it sparingly.

> ⚠️ **Lock**, climate **Stop** and charging **Stop** are sent the moment you tap them. Unlock and every start ask first.

## Climate, locks and scheduling

Climate works only on a car Kia lists as fully electric. Every start and stop is sent to the car.

### Start climate

Tap the **Climate** row, then choose:

- **Start heat** or **Start cool**: confirm or change the temperature. These send temperature and run time only, with no defrost, seats or heated wheel.
- **Start auto**: picks heat or cool from the outside weather and adds the accessories you chose. It asks first and lists what will run.
- **Presets**: **New preset** saves your current temperatures, run time and accessories (up to 8). Tap one to start it, or use Edit presets to rename, update or delete.

Below these, set **Run time** (1 to 30 minutes, 10 by default). Under **Auto settings** set the heat and cool temperatures, the outside temperature where auto switches to heat, and accessories. Seat heating and some accessories are untested, so check the car actually does them. **Mild weather** can skip automatic starts in comfortable weather.

If Kia’s report is over 30 minutes old, climate reads **May be off by now**. Tap **Stop climate**; if the stop isn’t confirmed, the app asks the car and tells you what it says.

<p>
<img src="images/guide/climate.png" alt="Climate screen" width="300">
<img src="images/guide/lock.png" alt="Lock screen" width="300">
</p>

### Lock, unlock and find the car

Tap the **Lock** row to lock or unlock, see which doors, hood or trunk are open, and use **Find my car**. It opens your maps app at the last reported spot.

### Climate before calendar events

The app cannot start the car by itself; a Shortcuts automation runs it for events that have an address.

1. Turn on **Calendar climate** on the **Schedules** screen and allow calendar access.
2. In **More**, **Calendar climate**, choose your calendars and how early to start (30 minutes by default).
3. Tap **Get the climate shortcut**. It starts by drive time, so run it once and allow what it asks. Then tap **Get the 15-minute timer** (iOS 27 or later) and switch on times around when you leave.
4. Without the timer, make your own automations; follow the steps on the GitHub page.

On **Schedules**, tap **Active** or **Skipped** to include or leave out an event. Tap the event itself for directions. All-day events, events with no location, web links and Zoom do not count. Other online meetings with a text location, such as Teams, can count, so mark them Skipped. With drive time, a notification shows when climate will start and warns if range may be short. For a fixed departure time, run autoclimate from a Time of Day automation. These automatic starts happen without asking, so park where running climate is safe.

<p>
<img src="images/guide/schedules.png" alt="Schedules screen" width="300">
</p>

```mermaid
flowchart LR
  A[Calendar event<br>with an address] --> B[Shortcuts automation<br>runs at set times]
  B --> C{Due to leave soon?}
  C -- Yes --> D[Climate starts<br>and you get a notification]
  C -- No --> E[Nothing is sent]
```

## Charging and batteries

Tap the **Charge** row on Home.

- **Start charging** asks first. **Stop charging** does not.
- **Level 1 estimate**: while the car is not charging, a line shows about how long a Level 1 outlet would take to reach your home charger limit. Treat it as rough.
- **Charge limits**: set **Home charger (AC)** and **Fast charger (DC)** from 50% to 100%, then tap **Save limits**. Nothing is sent until you do.
- **Charging level and time left**: shown when it can be worked out. The time is the car’s estimate, or the app’s own if the car sends none.
- **Charging settings**: contains **Home charger location**, **Electricity plan & prices**, and **Low-rate hours**. A recent GPS match at Home defaults an AC session to Home and uses your saved home rates unless you entered a session rate or receipt.
- **Low-rate hours**, under Charging settings: turn it on and set the hours and price, or use **Find my plan**. You get a warning when you tap Start outside those hours. It does not delay charging; set that on the car’s screen.
- **Charging history**: the main screen shows two recent sessions and **View all sessions**. Open a session to enter or change a rate and final total, choose a charger brand, or view available graphs. The difference between the estimated base price and receipt is shown as taxes/fees or a discount. Full history includes monthly totals and sorting/filtering by brand. Clear actions delete saved records.
- **Session graphs**: large filled dots and solid lines show reported readings; hollow dots and dotted lines show calculated energy. Missing data stays unavailable. **How to read these graphs** opens the help popup on the separate graph screen.
- **Batteries and efficiency**, directly above Charging settings on the main Charge screen: miles per kWh, main and 12V battery charts for 7 or 30 days, and where trip energy went. **Save as a text file** exports the battery log. This row opens a separate screen; Back returns to Charge.
- **Find a charger**: opens Google Maps or PlugShare near your phone or the car's last reported location. It does not import charger-account data.

Under **More**, **Charging**:

- **Home charger**: Level 1 (the default), Level 2, or your own kW. It is used for time estimates and cost.
- **Charging notification**: off by default; choose **Fast charging only** or **All charging**. Open the app after you plug in so it knows, and expect the real finish time to differ.

The 12V figure is a charge level, not volts. If it stays low, have the battery checked.

<p>
<img src="images/guide/charge.png" alt="Charge screen" width="300">
<img src="images/guide/batteries.png" alt="Batteries and efficiency" width="300">
</p>

## Driving and trips

The app does not collect trips on its own; you bring them in from **My Trips** on Kia’s website.

1. On Home, open **Driving** and tap **Get trips**, then **Open Kia**.
2. Sign in on Kia’s page if asked, open **My Trips** and choose your dates.
3. Scroll to the last trip.
4. Tap **X** at the top left. The app reads the trips on the page and tells you how many were new.

If the oldest trip is missing, scroll further and run **Get trips** again. Trips already saved are not added twice.

```mermaid
flowchart LR
  A[Driving: Get trips] --> B[Sign in on Kia's site<br>and open My Trips]
  B --> C[Scroll to the<br>last trip]
  C --> D[Tap X]
  D --> E[Trips saved<br>on your iPhone]
```

**Read your results**

- **Driving** shows **7 days**, **This month** and **Last month**, with miles and miles per kWh, plus energy use and regeneration.
- Tap one of those three rows to see every trip by day.
- Tap a trip for its time, average speed and energy used by driving, climate and accessories.

<p>
<img src="images/guide/driving.png" alt="Driving section on Home" width="300">
<img src="images/guide/trips.png" alt="Trips for this month" width="300">
</p>

**Other ways in:** copy the list on Kia’s site in Safari and tap **Import trips**. **Clear trips** deletes them from the iPhone.

Kia’s distances appear to be rounded to whole kilometres, so short trips are rough.

## Widgets, Lock Screen, Shortcuts and Siri

### Add a widget

- **Home Screen:** touch and hold an empty spot, tap **Edit**, **Add Widget**, find Scriptable and pick a size. Then touch and hold the widget, tap **Edit Widget** and set Script to **Niro Direct**.
- **Lock Screen:** touch and hold the Lock Screen, tap **Customize**, **Lock Screen**, tap the widget area, add Scriptable and choose **Niro Direct**.

Home Screen widgets come in small, medium and large. Set **Parameter** to `car` for a different car layout on small and medium, or `classic` for the older plain style. Leave it empty for the standard car-picture widget. Lock Screen widgets come as a circle, a rectangle or one line.

The standard widget has charge, climate, lock and calendar buttons; medium and large also have a refresh arrow. A button opens the matching screen and sends nothing. Widgets do not wake the car. iOS decides when they update, so check the age shown.

<p><img src="images/guide/widgets.png" alt="Home Screen widgets in three sizes and the three Lock Screen widgets" width="700"></p>

### Lock Screen looks

Edit a Lock Screen widget and type one of these words in **Parameter**. Leave it empty for the battery widget.

| Parameter | What it shows |
| --- | --- |
| `charge` | Battery percent, and time left while charging |
| `climate` | On, off, or OLD when an "on" report is over 30 minutes old |
| `lock` | Locked, UNLKD, or how many doors are open |
| `calendar` | When climate starts, or the next event's time; no names or places |

Tapping one opens that screen and sends nothing. Car readings show when they were taken.

<p><img src="images/guide/lock-looks.png" alt="Lock Screen widgets for charge, climate, lock and calendar" width="700"></p>

**Just a symbol:** type `lock icon` or `climate icon` for a circle with no words.

| Symbol | Meaning |
| --- | --- |
| Closed lock | Locked, with everything shut |
| Open lock | Unlocked, or a door, hood or trunk is open |
| Filled flame or snowflake | Climate on (snowflake if cooling) |
| Faded outline flame | Climate off |
| Question mark | Not known, or too old to trust |

No time is shown, so a lock symbol can be up to 24 hours old. Open the app to check.

<p><img src="images/guide/lock-icons.png" alt="Icon-only Lock Screen circles: locked, unlocked, climate off, climate on and not known" width="700"></p>

### Shortcuts and Siri

In Shortcuts, add Scriptable’s **Run Script**, choose Niro Direct and type one command as the input text (Input Type: Text). Turn on Allow Long Running for any command that locks or starts the car. Run the shortcut by name with Siri.

| Command | What it does |
| --- | --- |
| `status` | Reports battery, range, locks, doors, tires and 12V |
| `lock` or `togglelock` | Locks; neither ever unlocks |
| `climate` | Auto heat or cool |
| `autoclimate` | Auto, but skips mild weather if Skip when mild is on (off by default) |
| `heat` or `cool` | Starts with your saved accessories and seats |
| `calendar` or `calendar 25 min` | Climate for the next event, optionally by drive time |
| `nextaddress` | Gives the next event’s address for travel time |

> ⚠️ These commands run immediately, with no confirmation.

### Walk-away lock

Under **More**, **Walk-away lock**, follow the steps to lock when your phone disconnects from the car.

> ⚠️ This can lock your keys in the car, and it locks even if someone is still inside.

## More: settings, updates and multiple cars

**More** is at the bottom of Home. Tap a section title to open it.

| Where | Settings |
| --- | --- |
| Car and display | Car name; model (2019 to 2022, or 2023 and later); color; widget theme; °F or °C; maps app; multiple cars |
| Calendar climate | Calendars, start time, how often automations run, shortcuts |
| Walk-away lock | Setup steps |
| Charging | Charging notification, home charger |
| Update car data | Refresh, Refresh from the car, Extra data (testing) |
| Kia account | Sign in, Check connection, Sign out |
| Below the sections | Setup guide, Check for updates, What’s new, Beta updates, version, optional Ko-fi button |

**Extra data (testing)** shows more of what Kia sends, such as Kia Connect dates, without waking the car. **Copy these results** leaves out your login, VIN and location.

<p>
<img src="images/guide/more.png" alt="More screen" width="300">
</p>

### Updates and betas

The app checks for new versions when you open it and installs only when you tap **Install**. Installing replaces any edits you made to the script. Turning **Beta updates** off offers to put the regular version back. Betas get less testing.

### Multiple cars (limited testing)

1. Open **More**, **Car and display**, **Multiple cars**.
2. Switch cars with the **Car** row at the top of Home.
3. For widgets and shortcuts, add `@2` or `@Car name`, such as `lock @2`. Without it, they use car 1.

This has not yet been tried on a real two-car account, so check the car’s name before you tap Start or Unlock.

## Privacy, safety and troubleshooting

### Privacy

Your Kia login stays in the iPhone’s Keychain. Trips, charging history, the battery log and the last car status, including its location, stay on the iPhone.

- **Kia** receives your sign-in, status requests and commands.
- **Open-Meteo**, a weather service, receives a rounded location: the car’s, or your iPhone’s if the car has none.
- **GitHub** is contacted for updates, electricity plans and the 2023 car picture.
- **Maps apps** get a location or address when you tap for it. The drive-time shortcut also asks Apple Maps for the drive to your next event on its own.

**Sign out of Kia** and switching accounts permanently delete the saved history and trips. Signing out may not sign you out of Kia’s website inside Get trips.

### Safety

- Never start climate where running it could be unsafe.
- Check that the car did what you asked; Kia can be slow or fail.
- Do not share your password or VIN when reporting a problem.

### Troubleshooting

| Problem | Try this |
| --- | --- |
| Kia asks for a sign-in code | **More**, **Kia account**, **Sign in to Kia** |
| Numbers look old or say offline | **Refresh**; if still old, **Refresh from the car** |
| Commands are ignored | Check the 12V warning; drive the car if it is low |
| Widget says open to set up | Open the app and sign in |
| Lock Screen widget looks old after an update | Remove it and add it again |
| No trips imported | Wait for My Trips to show, scroll to the end, then tap X |
| A shortcut can’t find the app | Name the script exactly Niro Direct |

