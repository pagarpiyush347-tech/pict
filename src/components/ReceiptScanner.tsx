import React, { useState, useRef } from 'react';
import { Camera, Upload, X, Scan, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import Tesseract from 'tesseract.js';

interface ScannedData {
  amount: string;
  shopName: string;
  date: string;
  items: string[];
  category: string;
}

interface ReceiptScannerProps {
  onScanComplete: (data: ScannedData) => void;
  onClose: () => void;
}

export function ReceiptScanner({ onScanComplete, onClose }: ReceiptScannerProps) {
  const [image, setImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanResult, setScanResult] = useState<ScannedData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (event: any) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const extractReceiptData = (text: string): ScannedData => {
    // Regular expressions for common patterns
    const amountRegex = /(?:total|amount|sum|rs\.?|₹)\s*:?\s*(\d+(?:[,.]\d{2})?)/gi;
    const dateRegex = /(\d{1,2}[-/]\d{1,2}[-/]\d{2,4})/g;
    const shopNameRegex = /^([A-Z\s&]{3,})/m;
    
    // Extract amount
    let amount = '0';
    const amountMatches = [...text.matchAll(amountRegex)];
    if (amountMatches.length > 0) {
      // Get the last/largest amount (usually the total)
      const amounts = amountMatches.map(m => parseFloat(m[1].replace(',', '')));
      amount = Math.max(...amounts).toFixed(2);
    }

    // Extract shop name (usually first line with caps)
    let shopName = 'Unknown Store';
    const shopMatch = text.match(shopNameRegex);
    if (shopMatch) {
      shopName = shopMatch[1].trim();
    }

    // Extract date
    let date = new Date().toISOString().split('T')[0];
    const dateMatch = text.match(dateRegex);
    if (dateMatch) {
      date = dateMatch[0];
    }

    // Extract items (lines with prices)
    const itemRegex = /^([A-Za-z\s]{3,})\s+(\d+\.?\d*)/gm;
    const items: string[] = [];
    let itemMatch;
    while ((itemMatch = itemRegex.exec(text)) !== null && items.length < 5) {
      items.push(itemMatch[1].trim());
    }

    // Determine category based on items/shop name
    const category = determineCategory(text, shopName, items);

    return {
      amount,
      shopName,
      date,
      items,
      category,
    };
  };

  const determineCategory = (text: string, shopName: string, items: string[]): string => {
    const lowerText = (text + ' ' + shopName + ' ' + items.join(' ')).toLowerCase();
    
    if (lowerText.match(/grocery|supermarket|mart|vegetables|fruits/)) return 'Groceries';
    if (lowerText.match(/restaurant|cafe|food|dining|pizza|burger/)) return 'Food & Dining';
    if (lowerText.match(/fuel|petrol|diesel|gas station/)) return 'Transportation';
    if (lowerText.match(/pharmacy|medical|hospital|clinic/)) return 'Healthcare';
    if (lowerText.match(/clothing|fashion|apparel|shoes/)) return 'Shopping';
    if (lowerText.match(/movie|cinema|entertainment/)) return 'Entertainment';
    if (lowerText.match(/electricity|water|internet|telecom/)) return 'Utilities';
    
    return 'Shopping';
  };

  const scanReceipt = async () => {
    if (!image) return;

    setIsScanning(true);
    setError(null);
    setScanProgress(0);

    try {
      const result = await Tesseract.recognize(image, 'eng', {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            setScanProgress(Math.round(m.progress * 100));
          }
        },
      });

      const extractedText = result.data.text;
      console.log('Extracted Text:', extractedText);

      const scannedData = extractReceiptData(extractedText);
      setScanResult(scannedData);
    } catch (err) {
      console.error('Scan error:', err);
      setError('Failed to scan receipt. Please try again with a clearer image.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleConfirm = () => {
    if (scanResult) {
      onScanComplete(scanResult);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Receipt Scanner</h2>
            <p className="text-sm text-gray-500 mt-1">
              Upload or capture a receipt to auto-detect transaction details
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {!image ? (
            // Upload Section
            <div className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-gray-400 transition-colors">
                <Scan className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 mb-4">
                  Upload or capture a receipt image
                </p>
                <div className="flex items-center justify-center gap-4">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <Upload className="w-5 h-5" />
                    Upload Image
                  </button>
                  <button
                    onClick={() => cameraInputRef.current?.click()}
                    className="flex items-center gap-2 px-6 py-3 border-2 border-gray-900 text-gray-900 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <Camera className="w-5 h-5" />
                    Take Photo
                  </button>
                </div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-800">
                  <strong>Tips for better scanning:</strong>
                </p>
                <ul className="text-sm text-blue-700 mt-2 space-y-1 list-disc list-inside">
                  <li>Ensure good lighting and clear image</li>
                  <li>Keep receipt flat and fully visible</li>
                  <li>Avoid shadows or glare</li>
                </ul>
              </div>
            </div>
          ) : (
            // Preview & Scan Section
            <div className="space-y-4">
              {/* Image Preview */}
              <div className="relative rounded-xl overflow-hidden border border-gray-200">
                <img
                  src={image}
                  alt="Receipt"
                  className="w-full h-auto max-h-96 object-contain bg-gray-50"
                />
                <button
                  onClick={() => {
                    setImage(null);
                    setScanResult(null);
                    setError(null);
                  }}
                  className="absolute top-4 right-4 p-2 bg-white rounded-lg shadow-lg hover:bg-gray-100 transition-colors"
                >
                  <X className="w-5 h-5 text-gray-700" />
                </button>
              </div>

              {/* Scan Progress */}
              {isScanning && (
                <div className="bg-gray-50 rounded-xl p-6 space-y-3">
                  <div className="flex items-center gap-3">
                    <Loader2 className="w-5 h-5 text-gray-900 animate-spin" />
                    <span className="text-sm text-gray-700">Scanning receipt...</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-gray-900 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${scanProgress}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 text-center">{scanProgress}% complete</p>
                </div>
              )}

              {/* Error */}
              {error && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-medium text-red-900">Scan Failed</p>
                    <p className="text-sm text-red-700 mt-1">{error}</p>
                  </div>
                </div>
              )}

              {/* Scan Result */}
              {scanResult && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-4">
                  <div className="flex items-center gap-2 text-emerald-900 mb-4">
                    <CheckCircle className="w-5 h-5" />
                    <span className="font-medium">Receipt Scanned Successfully</span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-emerald-700 mb-1">Shop Name</p>
                      <p className="text-sm font-medium text-emerald-900">{scanResult.shopName}</p>
                    </div>
                    <div>
                      <p className="text-xs text-emerald-700 mb-1">Amount</p>
                      <p className="text-sm font-medium text-emerald-900">₹{scanResult.amount}</p>
                    </div>
                    <div>
                      <p className="text-xs text-emerald-700 mb-1">Date</p>
                      <p className="text-sm font-medium text-emerald-900">{scanResult.date}</p>
                    </div>
                    <div>
                      <p className="text-xs text-emerald-700 mb-1">Category</p>
                      <p className="text-sm font-medium text-emerald-900">{scanResult.category}</p>
                    </div>
                  </div>

                  {scanResult.items.length > 0 && (
                    <div>
                      <p className="text-xs text-emerald-700 mb-2">Items Detected</p>
                      <div className="flex flex-wrap gap-2">
                        {scanResult.items.map((item, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-white border border-emerald-200 rounded-full text-xs text-emerald-900"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center gap-3">
                {!scanResult && !isScanning && (
                  <button
                    onClick={scanReceipt}
                    disabled={isScanning}
                    className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Scan className="w-5 h-5" />
                    Scan Receipt
                  </button>
                )}
                {scanResult && (
                  <>
                    <button
                      onClick={() => {
                        setScanResult(null);
                        setImage(null);
                      }}
                      className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Scan Another
                    </button>
                    <button
                      onClick={handleConfirm}
                      className="flex-1 px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors"
                    >
                      Use This Data
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
