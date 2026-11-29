# Playbook: Run Fleet & Logistics Operations via HamroLink MCP

Track trucks, cargo tippers, diesel fuel expenses in NPR, workshop repairs, serialized spare parts, driver assignments, and active trips directly by chatting in **English** or **Romanized Nepali**.

---

## Step 1 — Daily Fleet Dispatch & Document Expiry Check

```text
@HamroLink Give me today's fleet briefing using fleet.query:
- List active vehicles and current routes
- Show total diesel spend this week
- Flag any upcoming bluebook, route permit, or driver license expiries
- Show open workshop repair tickets and garage spare parts stock
```

**Tools executed:** `fleet.query`

---

## Step 2 — Log Diesel & Workshop Repairs from Chat

```text
@HamroLink Update vehicle expenses for Ba 2 Kha 4812:
1. Log 45 liters of diesel at Mugling station, fuelRate: 158 NPR, odometer: 84210, route: "Kathmandu -> Pokhara" using fleet.log_fuel.
2. Record a workshop repair via fleet.create_repair (workshop: "Kalanki Heavy Motors", description: "Rear brake pad replacement & hub grease", repairCost: 6400, status: "Completed").
```

**Tools executed:** `fleet.log_fuel`, `fleet.create_repair`

---

## Step 3 — Track Serialized Spare Parts, Drivers & Live Trips

```text
@HamroLink Complete fleet updates:
1. Transfer tyre serial "TR-MGF-8821" from truck "Na 5 Kha 1120" to "Ba 2 Kha 4812" using fleet.manage_part.
2. Assign driver "Ram Bahadur Thapa" to "Ba 2 Kha 4812" using fleet.manage_driver.
3. Mark truck "Ba 2 Kha 4812" as "Ongoing" on route "Kathmandu -> Butwal" with fleet.update_trip_status.
```

**Tools executed:** `fleet.manage_part`, `fleet.manage_driver`, `fleet.update_trip_status`

---

## Quick Romanized Nepali Prompts

- **Diesel kharcha log garna:**
  `Ba 2 Kha 4812 truck ma Mugling pump bata 45 liter diesel haalyo, rate 158, odometer 84210 km — fuel entry log gardeu.`
- **Trip ra driver status update garna:**
  `Ba 2 Kha 4812 pokhara pugeko le trip status Completed ma update gara ra mermat kharcha record hera.`
