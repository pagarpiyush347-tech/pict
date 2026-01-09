import React, { useState, useRef } from 'react';
import { Camera, Upload, X, Check, AlertCircle, Loader } from 'lucide-react';
import Tesseract from 'tesseract.js';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { toast } from 'sonner';

interface ReceiptScannerProps {
  onScanComplete?: (data: any) => void | Promise<void>;
  onClose?: () => void;
}

interface TransactionData {
  merchant: string;
  amount: string;
  category: string;
  description: string;
  date: string;
  type: string;
}

const ReceiptScanner: React.FC<ReceiptScannerProps> = ({ onScanComplete, onClose }) => {
  const [step, setStep] = useState<'upload' | 'scanning' | 'preview'>('upload');
  const [image, setImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [extractedText, setExtractedText] = useState('');
  const [scanProgress, setScanProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  // Extracted transaction data
  const [transactionData, setTransactionData] = useState<TransactionData>({
    merchant: '',
    amount: '',
    category: 'Food',
    description: '',
    date: new Date().toISOString().split('T')[0],
    type: 'expense'
  });

  const categories = [
    'Food', 'Transport', 'Utilities', 'Entertainment', 'Shopping',
    'Healthcare', 'Education', 'Groceries', 'Rent', 'Insurance',
    'Subscriptions', 'Dining', 'Travel', 'Other'
  ];

  // Handle file upload
  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result && typeof e.target.result === 'string') {
          setImage(e.target.result);
          setImageFile(file);
          setError('');
          setStep('scanning');
          scanReceipt(e.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Camera capture
  const handleCameraCapture = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        if (e.target?.result && typeof e.target.result === 'string') {
          setImage(e.target.result);
          setImageFile(file);
          setError('');
          setStep('scanning');
          scanReceipt(e.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Scan receipt using Tesseract OCR
  const scanReceipt = async (imageData: string) => {
    try {
      setLoading(true);
      setScanProgress(0);

      const worker = await Tesseract.createWorker();
      
      const result = await worker.recognize(imageData);
      const text = result.data.text;
      
      setExtractedText(text);
      await worker.terminate();

      // Parse extracted text for transaction data
      parseReceiptText(text);
      setStep('preview');
    } catch (err) {
      console.error('OCR Error:', err);
      setError('Failed to scan receipt. Please try again.');
      setStep('upload');
    } finally {
      setLoading(false);
      setScanProgress(0);
    }
  };

  // Parse receipt text to extract relevant data
  const parseReceiptText = (text: string) => {
    // --- Improved Amount Extraction ---
    // Try to find the largest number after keywords like 'total', 'amount', etc.
    let amount = '';
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
    const amountKeywords = /total|amount|grand total|balance|paid|sum/i;
    let maxAmount = 0;
    for (const line of lines) {
      if (amountKeywords.test(line)) {
        const numMatch = line.match(/([\d,.]+)\s*$/);
        if (numMatch) {
          const val = parseFloat(numMatch[1].replace(/,/g, ''));
          if (val > maxAmount) maxAmount = val;
        }
      }
    }
    // Fallback: find the largest number in the whole text
    if (!maxAmount) {
      const allNums = text.match(/([\d]+[.,][\d]{2})/g);
      if (allNums) {
        maxAmount = Math.max(...allNums.map(n => parseFloat(n.replace(/,/g, ''))));
      }
    }
    if (maxAmount) amount = maxAmount.toFixed(2);

    // --- Improved Merchant Extraction ---
    // Skip lines with common non-merchant words
    const skipWords = /receipt|invoice|cash|total|date|time|amount|payment|thank|approved|code|shop/i;
    let merchant = '';
    for (const line of lines) {
      if (!skipWords.test(line) && line.length > 2) {
        merchant = line;
        break;
      }
    }
    if (!merchant && lines.length) merchant = lines[0];

    // --- Improved Date Extraction ---
    // Try multiple date formats
    let date = '';
    const datePatterns = [
      /(\d{1,2}[/-]\d{1,2}[/-]\d{2,4})/, // 31-12-2025 or 31/12/2025
      /(\d{4}[/-]\d{1,2}[/-]\d{1,2})/,   // 2025-12-31
      /(\d{1,2}\s+[A-Za-z]{3,9}\s+\d{2,4})/ // 31 December 2025
    ];
    for (const pattern of datePatterns) {
      const match = text.match(pattern);
      if (match) {
        date = match[1];
        break;
      }
    }
    if (!date) date = new Date().toISOString().split('T')[0];

    // Auto-categorize based on merchant name
    const category = categorizeExpense(merchant.toLowerCase());

    setTransactionData(prev => ({
      ...prev,
      merchant: merchant.substring(0, 100),
      amount: amount,
      category: category,
      description: text.substring(0, 200),
      date: formatDate(date)
    }));
  };

  // Auto-categorize expense
  const categorizeExpense = (merchantName: string): string => {
    const categoryPatterns = {
      'Food': ['restaurant', 'cafe', 'pizza', 'burger', 'mcdonald', 'subway', 'starbucks', 'diner', 'bistro', 'grill'],
      'Groceries': ['grocery', 'supermarket', 'walmart', 'target', 'trader', 'whole foods', 'kroger', 'safeway'],
      'Transport': ['gas', 'fuel', 'shell', 'exxon', 'chevron', 'uber', 'lyft', 'taxi', 'parking'],
      'Shopping': ['mall', 'store', 'boutique', 'shop', 'amazon', 'ebay'],
      'Healthcare': ['pharmacy', 'hospital', 'clinic', 'doctor', 'cvs', 'walgreens'],
      'Entertainment': ['cinema', 'movie', 'theater', 'concert', 'game', 'spotify'],
      'Travel': ['hotel', 'airline', 'airport', 'train', 'booking'],
    };

    for (const [category, keywords] of Object.entries(categoryPatterns)) {
      if (keywords.some(keyword => merchantName.includes(keyword))) {
        return category;
      }
    }
    return 'Other';
  };

  // Format date to YYYY-MM-DD
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      return date.toISOString().split('T')[0];
    } catch {
      return new Date().toISOString().split('T')[0];
    }
  };

  // Handle field changes
  const handleFieldChange = (field: keyof TransactionData, value: string) => {
    setTransactionData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Confirm and save transaction
  const handleConfirm = async () => {
    if (!transactionData.merchant || !transactionData.amount) {
      setError('Please fill in merchant name and amount');
      return;
    }

    setLoading(true);
    try {
      // Call parent component callback
      if (onScanComplete) {
        await onScanComplete({
          ...transactionData,
          amount: parseFloat(transactionData.amount),
          receipt: {
            image: image,
            extractedText: extractedText,
            timestamp: new Date().toISOString()
          }
        });
      }

      toast.success('Receipt Scanned!', {
        description: 'Transaction has been created successfully.'
      });

      setTimeout(() => {
        onClose?.();
      }, 1500);
    } catch (err) {
      setError('Failed to save transaction: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Receipt Scanner</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
            <p className="text-red-800 dark:text-red-200 text-sm">{error}</p>
          </div>
        )}

        {/* Upload Step */}
        {step === 'upload' && (
          <div className="space-y-6">
            <p className="text-gray-600 dark:text-gray-300">Upload or capture a receipt image to extract transaction details</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* File Upload */}
              <div
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-blue-300 dark:border-blue-600 rounded-lg p-8 cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition text-center"
              >
                <Upload className="w-8 h-8 mx-auto mb-2 text-blue-600 dark:text-blue-400" />
                <p className="font-semibold text-gray-900 dark:text-white">Upload Photo</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Click to select from device</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>

              {/* Camera Capture */}
              <div
                onClick={() => cameraInputRef.current?.click()}
                className="border-2 border-dashed border-green-300 dark:border-green-600 rounded-lg p-8 cursor-pointer hover:bg-green-50 dark:hover:bg-green-900/20 transition text-center"
              >
                <Camera className="w-8 h-8 mx-auto mb-2 text-green-600 dark:text-green-400" />
                <p className="font-semibold text-gray-900 dark:text-white">Take Photo</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Use device camera</p>
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleCameraCapture}
                  className="hidden"
                />
              </div>
            </div>
          </div>
        )}

        {/* Scanning Step */}
        {step === 'scanning' && (
          <div className="text-center py-12 space-y-4">
            <div className="flex justify-center">
              <Loader className="w-12 h-12 text-blue-600 dark:text-blue-400 animate-spin" />
            </div>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">Scanning Receipt...</p>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
              <div
                className="bg-blue-600 dark:bg-blue-400 h-2 rounded-full transition-all duration-300"
                style={{ width: `${scanProgress}%` }}
              />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300">Extracting text with AI...</p>
          </div>
        )}

        {/* Preview Step */}
        {step === 'preview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Image Preview */}
              <div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Receipt Image</p>
                {image && (
                  <img
                    src={image}
                    alt="Receipt"
                    className="w-full h-48 object-cover rounded-lg border border-gray-200 dark:border-gray-700"
                  />
                )}
              </div>

              {/* Extracted Text Preview */}
              <div>
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Extracted Text</p>
                <div className="w-full h-48 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-3 overflow-y-auto text-xs text-gray-700 dark:text-gray-300 whitespace-pre-wrap break-words">
                  {extractedText || 'No text extracted'}
                </div>
              </div>
            </div>

            {/* Transaction Details Form */}
            <div className="space-y-4 border-t border-gray-200 dark:border-gray-700 pt-6">
              <h3 className="font-semibold text-gray-900 dark:text-white">Transaction Details</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Merchant Name
                  </label>
                  <Input
                    value={transactionData.merchant}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFieldChange('merchant', e.target.value)}
                    placeholder="Store name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Amount
                  </label>
                  <Input
                    type="number"
                    step="0.01"
                    value={transactionData.amount}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFieldChange('amount', e.target.value)}
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Category
                  </label>
                  <select
                    value={transactionData.category}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleFieldChange('category', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Date
                  </label>
                  <Input
                    type="date"
                    value={transactionData.date}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFieldChange('date', e.target.value)}
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Description (Optional)
                  </label>
                  <Input
                    value={transactionData.description}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFieldChange('description', e.target.value)}
                    placeholder="Additional notes"
                  />
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 justify-end border-t border-gray-200 dark:border-gray-700 pt-6">
              <Button
                variant="secondary"
                onClick={() => {
                  setStep('upload');
                  setImage(null);
                  setExtractedText('');
                }}
              >
                Scan Another
              </Button>

              <Button
                onClick={handleConfirm}
                disabled={loading || !transactionData.merchant || !transactionData.amount}
              >
                {loading ? (
                  <>
                    <Loader className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Check className="w-4 h-4 mr-2" />
                    Confirm & Save
                  </>
                )}
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ReceiptScanner;
