# Get trips window repair

The released beta 12 confirms **Get trips?** and then awaits Kia's entire initial page load before presenting its WebView. A stalled network request or sign-in redirect can therefore leave the browser hidden after **Open Kia** is tapped.

The repair first loads a local instruction page, starts the Kia navigation using a request with a 25-second timeout, and presents the window without awaiting that navigation. The local page includes a retry link. Initial navigation failure is handled immediately and does not prevent presentation. Closing the window reads only text on HTTPS Kia pages; existing trip validation, import deduplication and selected-car checks remain.

Repeated taps are guarded for the complete confirmation/browser/import flow. Opening or reading errors show an alert with Safari copy/paste instructions instead of relying only on the table's status row. Cancellation and errors release the guard so the user can retry.

Automated checks reproduce an indefinitely unresolved initial load, prove the window presents before it finishes, and verify that text is read only after dismissal. Additional checks cover navigation failure, early dismissal, rejected hosts, cancellation, repeated taps, car changes, import success and visible fallback errors. The full existing beta test suite also runs against both generated entry points.

This branch is a repair candidate based on beta 12, not a new published release. An iPhone check is still required: Driving → Get trips → Open Kia should show the loading window promptly; sign in, open My Trips, choose dates, scroll and close to import. Also check offline behavior and cancellation/retry. No real Kia sign-in or trip import was performed during development.
