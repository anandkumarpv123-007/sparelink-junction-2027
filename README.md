# SpareLink

Junction 2027 Round 1 prototype for **Problem 2 — The Missing Spare Part**.

SpareLink helps a factory find a nearby spare, check supplier availability and record a reservation. It is a browser-based prototype with fictional supplier inventory and estimated pickup times.

## Run locally

From this directory, run `python3 -m http.server 8080` and open http://localhost:8080. No API keys or dependencies are needed.

## Demo walkthrough

1. Open the sourcing desk. The sample request is for a 6205-2RS bearing at MIHAN.
2. Compare exact-code matches, pickup estimates and prices. The 6205-ZZ lead is flagged as a different code and cannot be reserved.
3. Select **Confirm as supplier** on the pending lead to simulate a stock check.
4. Select **Review & reserve** on a confirmed exact match. Check maintenance approval and reserve.
5. Open Reservations to see the result. The available quantity is reduced.
6. Open Inventory to add or edit stock or import a CSV. Use **Reset demo** in the sidebar to restore sample data.

## CSV format

Use the headers `supplier,code,category,spec,qty,price`. Supplier IDs are s1–s4. Categories are Bearing, Belt, Sensor, Valve and Other. Imported records remain pending until confirmed.

```csv
supplier,code,category,spec,qty,price
s1,6205-2RS,Bearing,Sealed bearing,3,680
```

## Validation and limitations

- Run `node --test tests/core.test.js` with Node 18 or newer.
- Exact normalized part codes are prioritized. Similar bearing codes are shown for review only. The prototype never approves substitutes automatically.
- Supplier confirmation and maintenance approval are simulated user actions. No real supplier is contacted and no delivery is dispatched.
- Inventory and reservations are stored in browser localStorage. They are not shared across users or devices. Production use needs authenticated supplier accounts, a shared transactional database, audit logs and real transport estimates.
- Distances and pickup times are sample values, not live routing data. Final compatibility must be checked by qualified maintenance staff.
