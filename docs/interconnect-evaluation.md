# ChargePoint Interconnect evaluation for Niro Direct

Reviewed December 28, 2026. Research only; no vendor contact, signup or integration credentials have been submitted.

## Decision

Proceed to a technical/eligibility inquiry before implementing a connector. The crucial unresolved issue is whether an independent app can read a driver's existing sessions, including sessions started outside its own charging program. A platform able to originate and bill sessions does not necessarily grant that access.

## Verified public offering

| Item | Published scope |
| --- | --- |
| Basic | Public ChargePoint station access, locations, charging activity/detail records, tax handling and reporting. |
| Pro | Additional APIs, driver accounts, credits/discounts and analytics. |
| Add-ons | Partner-network access, Plug & Charge/Autocharge and managed payments. |
| Licensing | Usage-based; no dollar rates or minimums found in the reviewed pages. |
| Onboarding | Demo followed by an applications-engineering discussion. |

Source: [Interconnect product and FAQ](https://www.chargepoint.com/software-solutions/chargepoint-interconnect). The tiers do not establish which is sufficient for our read-only use case.

## Questions that determine feasibility

1. Can users authorize Niro Direct to read their existing ChargePoint accounts and charging history, without creating a new charging/billing program?
2. Can we see active sessions started using the network's own app, RFID, Autocharge/Plug & Charge or a payment card? Which require initiation through our integration?
3. Which of our network presets are available in the US and Canada, and which session fields are delivered for each? Please include ChargePoint, EVgo, Electrify America, Tesla, Blink, EV Connect, Shell Recharge, FLO, bp pulse and IONNA in the coverage matrix.
4. Do session updates include delivered kWh, instantaneous kW, start/stop timestamps, station/connector identifiers, current cost, fees/taxes and final receipts? What update frequency, delays and missing-field cases should the UI expect?
5. Is account linking supported, and is access revocable and limited to read-only scopes? Are events/webhooks available, or is polling required? Can we receive a sandbox, technical reference and sample session/detail records?
6. Is a free, independent iPhone/Android app eligible? What are setup costs, minimum monthly/annual commitments, API/session/user charges and partner-network add-on fees?
7. What attribution, storage/deletion, receipt-display and data-retention terms apply?
8. Does public charging access include privately owned Home Flex sessions, or would home charger data require another product?

No public OAuth contract, sandbox specification or support for arbitrary existing accounts was verified in this review. Do not invent endpoints or reuse unrelated station-owner credentials.

## Proposed first phase if approved

This is our design proposal, not a claim about ChargePoint's API.

- Connect one consenting test account with the least available permissions.
- Verify one active and one completed session against the network app/receipt.
- Normalize session ID, network/site, observation timestamps, delivered kWh, reported power, cost and itemized fees only where actually supplied.
- Keep charger-meter values distinct from Kia's battery-based estimates, and preserve user-entered receipt corrections.
- Match imported records conservatively; uncertain matches need review to avoid duplicate energy and cost.
- If business credentials or server callbacks are required, keep them in a small service rather than embedding a shared secret in the distributed Scriptable file. The current Kia connection can remain separate.
- Evaluate continuous monitoring, iPhone background limitations and update frequency after obtaining the transport/authentication contract.

Success requires correct account isolation, complete consent/revocation, accurate receipts and acceptable cost for a free app. If external session access is unavailable, reassess whether asking users to start charging through Niro Direct is worth the billing and support responsibilities.

## Ready-to-send inquiry

Subject: Interconnect feasibility for Niro Direct — read-only charging-session monitoring

Hello ChargePoint Interconnect team,

We develop Niro Direct, a free independent Kia EV companion app for iPhone and Android. We are evaluating an integration that lets consenting drivers view active charging sessions and import final session details into their charging history.

Our first requirement is read-only access. Can Interconnect link an existing driver's account and provide live session data and receipts for sessions started in ChargePoint or partner apps, rather than requiring charging and payment to originate through our app?

We would appreciate confirmation of eligibility for a small free app, US/Canada network coverage, available session fields and update frequency, authentication/sandbox documentation, and all setup/minimum/usage/add-on costs. Please also clarify whether privately owned Home Flex session data is included.

If this use case is supported, we would be interested in a technical discussion and an evaluation environment.

Thank you,
Niro Direct

Contact route: [Interconnect inquiry / demo](https://info.chargepoint.com/connect-with-an-expert.html?product-interconnect=).

## Open-source evidence and Kia Charge Pass follow-up

This evidence changes the evaluation: official Interconnect is one route, while an unofficial ChargePoint account client is another concrete technical lead. This review inspected source and documentation, not a live user's account.

- [mbillow/python-chargepoint](https://github.com/mbillow/python-chargepoint) is an MIT-licensed, unaffiliated account client. It implements active charging status and session retrieval; its session model includes delivered energy, reported power and receipt availability.
- [mbillow/ha-chargepoint](https://github.com/mbillow/ha-chargepoint) is an MIT-licensed Home Assistant integration. Account-level sensors expose active-session state, power, energy and running cost for home/public charging.
- [Hyundai-Kia-Connect/hyundai_kia_connect_api](https://github.com/Hyundai-Kia-Connect/hyundai_kia_connect_api) supports Kia vehicle status/charging controls. The inspected US implementation does not implement public-network Charge Pass receipts or sessions. No ChargePass search match was returned in the repository. This is scoped evidence, not proof that Kia has no such backend API.

Unofficial clients are not an Interconnect authorization or a guarantee of stable network access. Authentication and endpoint changes can break them. No credentials were collected or used; no authentication protections were bypassed.

### Kia distinction

[Kia Charge Pass](https://owners.kia.com/us/en/kiaConnectStore/kiaChargePass.html) offers public charging/session management within Kia Access. [Kia's terms](https://owners.kia.com/us/en/terms-of-service.ht.html) explicitly describe ChargePoint sharing session information with Kia. This establishes that Kia receives some session data, but does not establish third-party API rights, a public API, or compatibility with the vehicle-status session used by Niro Direct.

Automatic charging authorization is separate from data access. [EVgo Autocharge+](https://www.evgo.com/autocharge/) associates eligible vehicles and charging with the EVgo account; enrollment does not grant Niro Direct a session API. Kia's [Plug & Charge compatibility FAQ](https://owners.kia.com/us/en/kia-electrify.html) lists the 2025 EV6, 2026 EV9 and newer Kia EV models; it does not list the user's 2022 Niro. Kia Charge Pass enrollment/history and vehicle Plug & Charge support should not be conflated.

### Revised evaluation order

1. Review the ChargePoint account client's session/data behavior and authentication maintenance as the most concrete open-source lead.
2. Investigate documented/authorized access to Kia Charge Pass history, since the existing Kia account already anchors Niro Direct. First verify whether the user actually has Charge Pass sessions visible; do not assume existing Kia status credentials reach that backend.
3. Continue the official Interconnect inquiry if pricing, authorization, session coverage and account-linking make it worthwhile.

Tests with a consenting user's account would be required before promising a connector or importing records. Do not infer from station discovery that sessions initiated in unrelated accounts will be available.
