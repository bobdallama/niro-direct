# Kia Charge Pass: US session access

Reviewed December 29, 2026, after implementing the separate ChargePoint tester. No Kia account was accessed and no enrollment/payment action was taken.

## Findings

| Question | Evidence and limit |
| --- | --- |
| Is a 2022 Niro excluded from Charge Pass? | Kia's US FAQ says all Kia EV/PHEV models and trims are eligible with an active Kia Connect subscription. Actual enrollment/account standing still needs checking. This differs from Plug & Charge eligibility. |
| Does Kia expose history to drivers? | Kia advertises public charging history in Kia Access and session management through Charge Pass. This establishes a consumer feature, not a documented third-party API. |
| Does Kia receive ChargePoint session data? | Kia's terms explicitly describe session information including duration and location being shared with Kia. They do not establish that a personal ChargePoint account can read Charge Pass sessions. |
| Can Niro Direct's current Kia connection retrieve it? | The inspected US `KiaUvoApiUSA.py` implements vehicle telemetry/controls, not Charge Pass sessions or receipts. Repository search returned no ChargePass match. That does not prove the underlying service is absent. |
| Does other open-source Kia history work prove access? | European OneApp/CCI discussions and European Kia Charge account history are different products/regions. They do not establish US Charge Pass endpoints, authorization or compatibility with a 2022 US Niro. |

The separate **Electrify America Kia Charge Pass promotional credit program** is also not the same integration as the current multi-network Kia Access Charge Pass feature.

## Result

No working US Charge Pass session API or public third-party authorization contract was verified. Confidence: **90% that the reviewed public sources do not provide an implementation-ready US connector**; this is not a 90% claim that no private backend exists.

Do not create guessed endpoints, assume a Kia vehicle-status session is valid for another service, or enroll a payment account to conduct read-only research. Existing ChargePoint login and Kia-managed Charge Pass access may be separate identities; test coverage before promising imports from EVgo or other networks.

## Next concrete evidence needed

1. Confirm Charge Pass enrollment and whether a charging history entry is visible for this Niro in Kia Access/Owners Portal. Never request passwords, cookies or bearer tokens in chat.
2. If a supported receipt download/share option exists, use a user-provided receipt as the next input: station/network, session dates, delivered energy, currency, totals and any explicitly itemized fees. Do not mistake a missing fee breakdown for zero fees.
3. Ask Kia/ChargePoint for documented read-only access to the Kia-managed charging program if direct API integration is desired. No inquiry has been sent. Keep the Interconnect evaluation separate from this unofficial account tester.

## Primary sources

- [Kia US Charge Pass](https://owners.kia.com/us/en/kiaConnectStore/kiaChargePass.html): enrollment and session management.
- [Kia US FAQ](https://owners.kia.com/us/en/kia-electrify.html): all EV/PHEV model eligibility with Kia Connect, public history, Plug & Charge distinction, separate EA credits.
- [Kia terms, Charge Pass section](https://owners.kia.com/us/en/terms-of-service.ht.html): session-information sharing.
- [US open-source implementation](https://github.com/Hyundai-Kia-Connect/hyundai_kia_connect_api/blob/master/hyundai_kia_connect_api/KiaUvoApiUSA.py), inspected blob `5da0ab17f99e1e32f4caadd4781dd57ff08d139e`.
- [European Kia Charge account help](https://support.kiacharge.com/hc/en-gb/articles/19804551453457-Where-can-I-find-my-charging-sessions-in-the-Kia-Charge-account): different region/product; not US API evidence.
