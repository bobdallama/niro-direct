# Direct session integration: other nine network presets

Reviewed December 28, 2026. These are research findings, not implemented account connections. Public station discovery, starting a charge through a partner and reading an arbitrary existing driver's session/history are different capabilities. No credentials, private endpoints or account data were used for this review.

| Network | Verified public information | Remaining question for Niro Direct |
| --- | --- | --- |
| ChargePoint | Interconnect offers APIs for charging activity, session records and charging detail records across ChargePoint/partner networks, with program tiers. | Commercial onboarding, cost, and whether existing-driver sessions can be linked/read without originating them through our program. |
| Electrify America | Its Uber integration supports starting, monitoring and paying for sessions inside Uber. | Access for a small independent app; a suitable public self-serve driver API was not verified. |
| Tesla | Fleet API documents charging history/invoices; its charging_sessions endpoint is restricted to business fleet owners. | Whether history covers a Kia driver's Supercharger sessions; general live Kia-session access is not established. |
| Blink | Official Presto partnership provides partner app/API charging access, availability and session initiation. | Approved route and live/read-only access to a driver's existing sessions. |
| EV Connect | Flexible APIs support branded apps and charging integration with customer/billing systems. | Onboarding, individual driver authorization and actual session fields available under a suitable agreement. |
| Shell Recharge | Shell EV Public Charge Sessions documents active sessions, status, start/stop and session details. | US account/network coverage, approval and access to sessions initiated outside the integration. |
| FLO | Official roaming agreements allow use across network partners. | A suitable third-party driver session-read API was not verified. Partner confirmation needed. |
| bp pulse | Official Presto collaboration supports finding stations, real-time availability and initiating charging. | Read-only/live telemetry and existing account history access; app eligibility and costs. |
| IONNA | Official FAQ lists ChargePoint, EV Connect, Presto and automaker apps including Kia Access as supported charging apps. | Approval or a roaming integration suitable for Niro Direct; a self-serve personal session-read API was not verified. |

## Multi-network route

ChargePoint Interconnect and a roaming platform such as Presto could reduce the number of separate integrations. This corrects the earlier assumption that every network necessarily needs its own implementation. Coverage and permission depend on the contract and the network; an aggregator's ability to start/bill its own sessions does not prove it can read unrelated sessions started with a network's app, credit card or another account.

The practical evaluation should ask for read-only active-session data, delivered kWh/power/timestamps, receipt history, user authorization, account linking, geographic coverage, API charges and whether sessions must originate through the integration. Do not promise continuous telemetry or access for Niro Direct before that is confirmed.

## Primary sources

- [ChargePoint Interconnect](https://www.chargepoint.com/software-solutions/chargepoint-interconnect)
- [Uber: Charge with Uber and Electrify America](https://www.uber.com/us/en/newsroom/introducing-charge-with-uber/)
- [Tesla charging endpoints](https://developer.tesla.com/docs/fleet-api/endpoints/charging-endpoints)
- [Blink and Presto](https://blinkcharging.com/news/blink-and-presto-announce-strategic-collaboration-to-provide-advanced-tools-for-ev-fleet-charging)
- [EV Connect APIs and white-label integration](https://www.evconnect.com/services/white-label/)
- [Shell public charge-session API](https://developer.shell.com/api-catalog/ev-public-charge-sessions/api-overview?session_lang=en)
- [FLO network and roaming](https://www.flo.com/en-ca/flo-network/)
- [Presto and bp pulse](https://www.prestocharging.com/presto-and-bp-pulse-announce-collaboration)
- [IONNA supported apps](https://www.ionna.com/faqs/)
- [Presto's network list](https://help.prestocharging.com/en/articles/8268298-which-charging-networks-do-you-partner-with)
