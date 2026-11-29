# Playbook: Run a Full Restaurant & QR Ordering System via HamroLink MCP

Launch a restaurant website with **printable QR table menus** (`Tables 1–10`), `0% commission` takeaway/delivery checkout, and live **Kitchen Order Tickets (KOT)** from **Claude**, **ChatGPT**, or **Cursor**.

---

## Step 1 — Launch Restaurant Site & Provision QR Dining Tables

```text
@HamroLink Set up our Kathmandu cafe online ordering:
1. List restaurant templates via website.list_templates (category: "restaurant").
2. Run website.preflight for "Himalayan Chulo Cafe" (subdomain: "himalayanchulo", phone: "9801122334", email: "hello@himalayanchulo.com.np", location: "Jhamsikhel, Lalitpur").
3. Once published with website.create, create dining tables "Table 01" through "Table 06" (4 seats each) using restaurant.table_create so each table gets its own QR ordering link.
```

**Tools executed:** `website.list_templates`, `website.preflight`, `website.create`, `restaurant.table_create`, `restaurant.table_list`

---

## Step 2 — Build Menu Categories & Run Dish Discounts

```text
@HamroLink Populate our menu with restaurant.menu_create:
1. "Steamed Jhol Momo" (NPR 240, category: "Momo", tag: Chef Special)
2. "Veg Thakali Khana Set" (NPR 420, category: "Thakali", vegetarian: true)
3. "Iced Masala Chiya" (NPR 160, category: "Drinks")
Then apply a 15% Happy Hour discount on "Iced Masala Chiya" using restaurant.apply_discount and check all active items with restaurant.menu_list.
```

**Tools executed:** `restaurant.menu_create`, `restaurant.menu_update`, `restaurant.apply_discount`, `restaurant.menu_list`

---

## Step 3 — Manage Live Kitchen Orders (KOT) & Takeaway

```text
@HamroLink Show active dine-in and takeaway orders right now using restaurant.order_list. Move order #KOT-22 from "received" to "preparing" (estimated 15 minutes) via restaurant.order_update_status.
```

**Tools executed:** `restaurant.order_list`, `restaurant.order_update_status`

---

## Quick Romanized Nepali Prompts

- **Naya dish menu ma thapna:**
  `Menu ma "Buff C-Momo" रु 280 ma thapdeu ra sold out bhayeko "Pork Sekuwa" temporarily unavailable mark gara.` *(calls `restaurant.menu_create` / `restaurant.menu_update`)*
- **Kitchen ticket check garna:**
  `Aile kitchen ma kati ota pending dine-in ra takeaway order cha list dekhau.`
