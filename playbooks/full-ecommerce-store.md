# Playbook: Run a Full E-Commerce Store via HamroLink MCP

Run an entire Nepali D2C / retail online store (eSewa, Khalti, Fonepay QR checkout with **0% platform commission**) directly from **ChatGPT**, **Claude Desktop**, or **Cursor**.

> **Important Metering Note:** Plan product limits (`30` Starter / `80` Business / `200` Growth / `500` Scale) count **parent products only**. Unlimited size, color, weight, SKU, image, and per-variant stock combinations inside a single product count as **1 product**.

---

## Step 1 — Day-1 Store Launch Prompt

```text
@HamroLink I want to launch an online clothing & crafts store in Nepal:
1. Show me ecommerce templates using website.list_templates (category: "ecommerce").
2. Run website.preflight for:
   - Business Name: "Hile Threads"
   - Subdomain: "hilethreads"
   - Phone: "9841234567"
   - Email: "hello@hilethreads.com.np"
   - Location: "Patan, Lalitpur"
   - Description: "Handwoven Nepali winter wear, pashmina shawls, and dhaka crafts with inside & outside Kathmandu Valley delivery."
Show me the preflight preview first so I can confirm before calling website.create.
```

---

## Step 2 — Add Multi-Variant Size & Color Products + Payment Setup

```text
@HamroLink Setup my catalog and payments:
1. Upload my product photos via media.upload.
2. Add "Pure Pashmina Shawl" at NPR 3,200 in category "Winter Wear" with variants using commerce.create_product:
   - Cream / Free Size (stock: 14)
   - Charcoal Black / Free Size (stock: 9)
3. Add "Cotton Winter Hoodie" at NPR 2,450 with variants: Black-M (12), Black-L (8), Black-XL (5), Olive-L (10).
4. Configure checkout with commerce.update_payment_config (eSewa, Khalti, Fonepay QR + Cash on Delivery) and set free delivery above NPR 2,500 using commerce.set_free_shipping.
```

**Tools executed:** `media.upload`, `commerce.create_product`, `commerce.update_payment_config`, `commerce.set_free_shipping`

---

## Step 3 — Launch Festival Flash Sales (Dashain / Tihar)

```text
@HamroLink Check existing promos with commerce.list_promotions, then launch a 7-day "DASHAIN20" promotion giving 20% OFF across my "Winter Wear" category with a live countdown banner using commerce.create_promotion. Also publish any pending changes with website.publish.
```

**Tools executed:** `commerce.list_promotions`, `commerce.create_promotion`, `website.publish`

---

## Step 4 — Daily Order Fulfillment, Udharo Ledger & 13% VAT Invoicing

```text
@HamroLink Run my evening store check:
1. List today's pending orders with commerce.order_list.
2. Show full order details (commerce.order_get) for order #ORD-104, mark payment PAID (commerce.order_update_payment_status), and move fulfillment to "out_for_delivery" (commerce.order_update_status).
3. Generate an official 13% IRD VAT invoice with Fonepay QR and return the 1-click wa.me share URL using invoice.create.
4. Check unpaid customer credit balances using crm.udharo_manage and give me a 30-day revenue breakdown with commerce.sales_report and bi.get_insights.
```

**Tools executed:** `commerce.order_list`, `commerce.order_get`, `commerce.order_update_payment_status`, `commerce.order_update_status`, `invoice.create`, `crm.udharo_manage`, `commerce.sales_report`, `bi.get_insights`

---

## Quick Romanized Nepali Prompts

- **Naya product & variant thapna:**
  `Mero store ma "Dhaka Jacket" रु 2,800 ma rakha — M size ma 6 ota, L size ma 10 ota, XL ma 4 ota stock haaldeu.`
- **Stock ghatbad garna:**
  `Dhaka Jacket ko XL size ma 5 ota stock thapdeu ani price रु 2,650 update gara.` *(calls `commerce.update_product`)*
- **Aaja ko bikri & baki hisab herna:**
  `Aaja kati ota order aayo ra kati paisa PAID bhayo dekhau, ani Suman ko Udharo balance check gara.`
