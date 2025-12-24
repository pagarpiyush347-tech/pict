# Receipt Scanner Feature

## Overview
The Receipt Scanner feature allows users to automatically extract transaction details from receipt images using OCR (Optical Character Recognition) technology.

## Features

### Auto-Detection Capabilities
The scanner automatically detects:
- **Amount**: Total transaction amount
- **Shop Name**: Merchant/store name
- **Date**: Transaction date
- **Items**: Individual items purchased (up to 5)
- **Category**: Auto-categorized based on merchant and items

### How to Use

1. **Access the Scanner**
   - Navigate to the Transactions page
   - Click the purple "Scan Receipt" button in the header, OR
   - Click the scan icon (📷) on the Transactions stats card

2. **Upload Receipt**
   - Choose "Upload Image" to select a receipt photo from your device
   - OR choose "Take Photo" to capture a receipt using your camera

3. **Scan & Review**
   - Click "Scan Receipt" to process the image
   - Wait for OCR processing (progress bar shows completion)
   - Review the extracted data:
     - Shop Name
     - Amount
     - Date
     - Category
     - Detected Items

4. **Confirm & Save**
   - Click "Use This Data" to add the transaction to your list
   - OR click "Scan Another" to try a different receipt

### Tips for Best Results

✅ **Do:**
- Ensure good lighting when capturing receipts
- Keep the receipt flat and fully visible
- Use clear, high-resolution images
- Avoid shadows or glare on the receipt

❌ **Avoid:**
- Blurry or out-of-focus images
- Crumpled or folded receipts
- Low-light conditions
- Partial receipt images

### Auto-Categorization

The scanner intelligently categorizes transactions based on keywords:

| Keywords | Category |
|----------|----------|
| grocery, supermarket, mart, vegetables, fruits | Groceries |
| restaurant, cafe, food, dining, pizza, burger | Food & Dining |
| fuel, petrol, diesel, gas station | Transportation |
| pharmacy, medical, hospital, clinic | Healthcare |
| clothing, fashion, apparel, shoes | Shopping |
| movie, cinema, entertainment | Entertainment |
| electricity, water, internet, telecom | Utilities |

### Technical Details

- **OCR Engine**: Tesseract.js
- **Supported Image Formats**: JPG, PNG, JPEG
- **Processing Time**: ~5-15 seconds depending on image quality
- **Language Support**: English

### Implementation

The feature consists of two main components:

1. **ReceiptScanner.tsx**: The modal component with OCR functionality
2. **Integration**: Added to Transactions.tsx with scan button

### Code Example

```tsx
<ReceiptScanner
  onScanComplete={(data) => {
    // Handle scanned data
    console.log(data);
    // {
    //   amount: "125.50",
    //   shopName: "SUPERMART",
    //   date: "2024-12-21",
    //   items: ["Milk", "Bread", "Eggs"],
    //   category: "Groceries"
    // }
  }}
  onClose={() => setShowReceiptScanner(false)}
/>
```

### Future Enhancements

- [ ] Multi-receipt batch processing
- [ ] Receipt history and re-scanning
- [ ] Manual correction interface
- [ ] Support for more languages
- [ ] Receipt image enhancement (auto-rotate, crop, sharpen)
- [ ] Cloud storage integration for receipt images
- [ ] Tax deduction categorization
- [ ] Receipt splitting for shared expenses

## Troubleshooting

**Problem**: Scanner is not detecting text
- **Solution**: Ensure the image is clear and well-lit. Try retaking the photo.

**Problem**: Wrong amount detected
- **Solution**: The scanner picks the largest amount (usually the total). Verify the receipt is complete and total is visible.

**Problem**: Incorrect category
- **Solution**: After using scanned data, you can manually edit the transaction to change the category.

**Problem**: Slow scanning
- **Solution**: Reduce image size or use a clearer image with less background noise.

## Dependencies

```bash
npm install tesseract.js
```

## Browser Compatibility

- Chrome: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Edge: ✅ Full support
- Mobile browsers: ✅ Full support (camera capture available)
