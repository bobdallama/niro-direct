# Beta 5 performance candidate

Scope: the approved startup, redraw and repeated-read changes only. Stable 1.8.1 and the public beta 4 remain unchanged. No network-request deduplication, provider permission changes, artwork compression or layout redesign is included.

## Opening

For an authenticated existing Kia account, a saved snapshot can draw before its network refresh finishes. It must have a matching owner/vehicle stamp and valid source time. The current status row identifies saved data while refreshing, and the existing source timestamps remain visible.

New or untrusted caches use the original network-first path. Older caches gain a stamp after a successful beta-5 status read. A renewed Kia vehicle key may need the next matching read before fast startup is eligible. An offline fallback cannot use a snapshot stamped for another account or vehicle. Legacy offline data is accepted only when its saved data-owner marker matches the signed-in owner.

Vehicle actions are gated until the initial cached startup refresh succeeds. Normal post-command verification remains unchanged. Sign-in/out and car/connection switching wait for pending work, preventing an account change from racing the startup read. Late results cannot redraw a closed table.

The UK/EU dashboard already presents before status loading. This candidate removes its redundant first build and reuses its identical artwork/bar images; it retains the same read-only/provider behavior.

## Rendering and reads

- Settings, charging history, battery history and trips are read once during a synchronous render. The cache ends when rendering ends; event callbacks and later renders read current storage. Writes invalidate affected entries. Vehicle paths remain separate.
- Header and graph bitmaps are reused only for matching data/context, using small bounded caches. Changed account, vehicle, theme, settings, artwork or data invalidates the appropriate key/cache. The original drawing functions, colors, fonts, dimensions and notched limits are retained.
- Unchanged battery-chart samples may reuse the first image drawn within the same minute. New samples, ranges, colors or a new minute redraw the chart.
- Status redraw bursts are coalesced over 16 milliseconds. Direct navigation still draws immediately and cancels stale queued work. The existing 60-ms two-stage scroll-to-top behavior is preserved.
- Closing a table clears its image cache and cancels queued redraws.

## Repeat-work measurement

Run `node scripts/benchmark-ui-work.cjs`. This deterministic fixture exercises the actual settings/history readers and compact-header drawing function, plus the redraw scheduler. Graphics APIs are mocked. It measures operation counts, not native rendering duration or network latency.

| Fixture operation | Uncached/uncoalesced | Optimized |
| --- | ---: | ---: |
| 20 settings requests within one render | 20 Keychain reads | 1 |
| 2 charging-history requests within one render | 2 file reads | 1 |
| 10 identical compact-header requests | 10 drawing contexts | 1 |
| 10 status updates in one scheduling burst | 10 redraws | 1 |

Do not interpret these counts as an app-wide percentage speedup. iPhone launch time, full refresh time, native memory use and interaction latency remain unmeasured.

## Validation and device checks

Run `node scripts/embed-pleos-in-app.cjs` and `node --test tests/*.test.cjs`. All 159 tests pass. This includes original palette/artwork/hero/stepper/limit-code hash checks, existing charging and regional tests, package equality and 12 new performance tests.

New checks cover first presentation before a pending status request, owner/vehicle matching, action gating after a failed refresh, late-close behavior, scoped read invalidation, bounded bitmap reuse, redraw cancellation, and owner changes during status loading.

On iPhone, compare beta 4 and the candidate using the same account, history and network. First complete one status read in beta 5, then close/reopen and separately compare time to the first screen versus time to refreshed data. Check Charge, limits, graphs, Back/scroll position, receipts and saved prices. Try a failed startup refresh and reconnect, and verify that the same look and layout are retained. Stable/public publication is a separate step after review.
