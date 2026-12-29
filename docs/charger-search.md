# Charger search: integration choices

Reviewed December 28, 2026 for the Scriptable iPhone app.

The first implementation opens an external service from **Find a charger**. It does not fetch station data into Niro Direct. This avoids API credentials, paid-service setup and a server for a free Scriptable app.

| Service | Link out | Read station data inside Niro Direct |
| --- | --- | --- |
| Google Maps | Universal Maps search URL, no API key; opens the app when installed or a browser otherwise. | Places API (New) supports charging-station searches, connector/power filters and EV fields. Production access requires API credentials and billing. Field selection controls the billed SKU. Availability and coverage need evaluation before promising live status. |
| PlugShare | Documented map-region and station permalinks support web/iOS/Android. | Licensed API access. The current request form says commercial licenses only and no personal/non-commercial licenses. This needs a licensing decision before integration. |

The button lets the person choose a service, then the car's last reported location, phone location or no supplied coordinates. Phone location is requested only when selected. The flow explains that the selected location goes to the service. Connector compatibility, station availability and navigation remain in the chosen service. The car's last location can be stale. Google text search near coordinates is a search hint rather than a strict geographic filter.

An in-app Google station list is technically feasible, but a shared billable API key must not be embedded in the distributed script. A future design would need individually configured keys or a service that controls access and spending, plus attribution and storage-policy review. This is an architectural and cost decision, not required for the link-based feature.

## Official references

- [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started)
- [Google Places Text Search](https://developers.google.com/maps/documentation/places/web-service/text-search)
- [Google Places billing](https://developers.google.com/maps/documentation/places/web-service/usage-and-billing)
- [PlugShare permalinks](https://developer.plugshare.com/permalink.html)
- [PlugShare API access](https://developer.plugshare.com/access)

## Session details: available and deferred

The new session view shows the observed first/latest timestamps, observed window, battery start/latest percentages, estimated added kWh, detected/inferred charging type, battery capacity used for new records, odometer when available, entered fast-charging tariff/fee, estimated cost and optional final receipt total. It preserves older records.

Exact billing start/end, energy delivered by the charger, idle fees, a peak-power figure and a charging curve are not reconstructed from sparse battery readings. Station name, network and location are not currently stored in the charge log. They could be added later as manual labels or explicitly sourced data. A charging curve would require recording time-stamped power samples where the vehicle actually reports them, with visible gaps and no claim of continuous telemetry.

Validation: `node --test tests/charging.test.cjs`. Scriptable UI, location permissions, app handoff, two-car behavior and charger comparisons require device testing before release.
