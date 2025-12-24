# Sample Receipt for Testing

For testing the receipt scanner, here are some sample receipt formats that work well:

## Test Receipt Format 1: Simple Grocery Receipt

```
═══════════════════════════════════
         RELIANCE FRESH
      123 Main Street, Mumbai
═══════════════════════════════════

Date: 21/12/2024               Bill No: 12345
Time: 14:30

Items:
─────────────────────────────────── 
Milk 1L                        ₹65.00
Bread Whole Wheat              ₹42.00
Eggs (12 pcs)                  ₹84.00
Rice 5kg                      ₹285.00
Sugar 1kg                      ₹48.00
Cooking Oil 1L                ₹165.00
───────────────────────────────────

Subtotal:                     ₹689.00
Tax (5%):                      ₹34.45
───────────────────────────────────
TOTAL:                        ₹723.45
═══════════════════════════════════

Payment Method: Cash
Thank you for shopping with us!
```

## Test Receipt Format 2: Restaurant Bill

```
═══════════════════════════════════
          THE PIZZA HOUSE
        456 Park Avenue, Delhi
═══════════════════════════════════

Date: 21-12-2024          Receipt: R-5678
Server: John              Table: 12

───────────────────────────────────
Margherita Pizza (L)          ₹450
Garlic Bread                  ₹150
Coke 2x                       ₹120
Pasta Alfredo                 ₹380
───────────────────────────────────

Subtotal                    ₹1,100
Service Charge (10%)          ₹110
GST (5%)                       ₹55
───────────────────────────────────
TOTAL AMOUNT                ₹1,265
═══════════════════════════════════

Paid: Cash
Thank You! Visit Again
```

## Test Receipt Format 3: Fuel Station

```
═══════════════════════════════════
      INDIAN OIL PETROL PUMP
          Highway Road, Pune
═══════════════════════════════════

Date: 21/12/2024
Time: 09:15 AM
Vehicle: MH12AB1234

───────────────────────────────────
Product: Petrol (Premium)
Quantity: 15.00 Liters
Rate: ₹108.50/L
───────────────────────────────────

AMOUNT:                     ₹1,627.50
═══════════════════════════════════

Payment: Card
Transaction ID: TXN123456789
```

## Test Receipt Format 4: Pharmacy

```
═══════════════════════════════════
       APOLLO PHARMACY
      789 Health Street, Bangalore
═══════════════════════════════════

Bill No: PH-2024-9876
Date: 21-12-2024  Time: 11:20

───────────────────────────────────
Paracetamol 500mg (10)         ₹25
Vitamin D Capsules             ₹285
Hand Sanitizer 500ml           ₹120
Face Masks (Pack of 50)        ₹450
───────────────────────────────────

Subtotal                       ₹880
Discount (5%)                  -₹44
───────────────────────────────────
TOTAL                          ₹836
═══════════════════════════════════

Paid by: UPI
```

## Tips for Creating Test Receipts

### For Best OCR Results:

1. **Font**: Use clear, sans-serif fonts
2. **Size**: Keep text at least 12pt
3. **Contrast**: Black text on white background works best
4. **Spacing**: Add clear line breaks between sections
5. **Alignment**: Use consistent alignment (left or center)

### Key Elements to Include:

- ✅ Store/Restaurant name (in CAPS at top)
- ✅ Date in format: DD/MM/YYYY or DD-MM-YYYY
- ✅ Item list with names
- ✅ Total amount clearly labeled (TOTAL, AMOUNT, etc.)
- ✅ Currency symbol: ₹ or Rs

### What to Avoid:

- ❌ Fancy decorative fonts
- ❌ Very small text (< 10pt)
- ❌ Colored backgrounds
- ❌ Watermarks or overlays
- ❌ Handwritten receipts (unless very clear)

## Creating a Test Receipt

### Method 1: Print These Templates
1. Copy any receipt format above
2. Paste into a text editor
3. Print on white paper
4. Take a photo with your phone
5. Upload to the scanner

### Method 2: Digital Test
1. Copy any receipt format above
2. Paste into a Word/Google Doc
3. Take a screenshot
4. Save as image (PNG/JPG)
5. Upload to the scanner

### Method 3: Use Real Receipts
- Physical grocery receipts work great
- Restaurant bills (printed, not handwritten)
- Fuel station receipts
- Store purchase receipts

## Expected Results

When scanning the above receipts, you should see:

**Receipt 1 (Grocery)**
- Amount: 723.45
- Shop: RELIANCE FRESH
- Category: Groceries
- Items: Milk, Bread, Eggs, Rice, Sugar

**Receipt 2 (Restaurant)**
- Amount: 1265
- Shop: THE PIZZA HOUSE
- Category: Food & Dining
- Items: Pizza, Garlic Bread, Coke, Pasta

**Receipt 3 (Fuel)**
- Amount: 1627.50
- Shop: INDIAN OIL PETROL PUMP
- Category: Transportation
- Items: Petrol

**Receipt 4 (Pharmacy)**
- Amount: 836
- Shop: APOLLO PHARMACY
- Category: Healthcare
- Items: Paracetamol, Vitamin D, Sanitizer, Masks

## Troubleshooting Test Results

If the scanner isn't reading correctly:

1. **Increase brightness** of the image
2. **Crop** to show only the receipt
3. **Straighten** any tilted images
4. **Ensure good lighting** when photographing
5. **Avoid shadows** on the receipt
6. **Use higher resolution** images

Happy Testing! 🎉
