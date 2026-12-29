# Home charger defaults in beta 12

Charge offers a saved Home point. Setup uses either a car location reported less than 10 minutes ago or the phone's current coordinates with horizontal accuracy within 50 metres. The default radius is 100 metres; 50, 100, 150 and 250 metres are selectable. Setup explicitly asks the user to park at the home charger before saving.

The point is kept in the existing local Keychain settings and shared by the user's cars. No address lookup, external map request or station lookup is performed to match Home. The session stores only a brand/source label, not the coordinates. Signing out removes the saved point with the car data. Removing or disabling matching leaves historical labels intact.

Automatic Home defaults require all of the following:

- A valid enabled saved point.
- A new Kia reading reporting active charging, with no fast-charge classification.
- Valid car coordinates and a separate location timestamp within 10 minutes of the charging reading (with up to 2 minutes of forward clock skew tolerated).
- An online reading and distance within the chosen radius.
- No existing brand and no explicit manual Unspecified choice.

Matching uses the car's GPS coordinates. A phone at Home does not establish that the car is there. There is no background arrival geofence, continuous phone tracking, automatic start/stop or extra vehicle wake-up. New data may label an active unlabeled session when GPS arrives later. Completed records are not relabeled. A later fast-charge detection removes only a GPS-assigned Home default; manual labels remain.

Manual selections write `brandSource: manual`, including Unspecified, so future observations respect the user's correction. Automatically matched labels use `brandSource: home-gps`. The view shows the origin and keeps the normal brand picker available.

GPS drift, a lagging car location within the freshness allowance and a public AC charger close to Home can still produce an incorrect default. Users can reduce the radius and override the label. This is a convenience default, not proof of which charger delivered energy.

Validation: 53 tests pass across charging, receipt/brand/graph details, the beta 8 baseline and Home setup/matching. Home-specific checks cover nearby/away, accuracy/radius, stale/offline/future/invalid location data, fast-charge exclusion/reclassification, manual overrides, historical preservation, cancellation and car switching during setup. Device checks remain for actual Kia location timestamps, iOS location permission/accuracy and native layout.

API reference: [Scriptable Location](https://scriptable.app/docs/reference/location/).
