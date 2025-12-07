import React, { useState, useCallback } from 'react';
import Papa from 'papaparse';
import Header from '../../components/ui/Header';
import FileUploadZone from './components/FileUploadZone';
import DataPreviewTable from './components/DataPreviewTable';
import ProcessingStatus from './components/ProcessingStatus';
import SuccessConfirmation from './components/SuccessConfirmation';

const CSVUploadInterface = () => {
  const [uploadState, setUploadState] = useState('idle'); // idle, uploaded, processing, processed, error
  const [selectedFile, setSelectedFile] = useState(null);
  const [csvData, setCsvData] = useState(null);
  const [processedData, setProcessedData] = useState(null);
  const [error, setError] = useState('');
  const [processingStatus, setProcessingStatus] = useState('');
  const [processingProgress, setProcessingProgress] = useState(0);

  const handleFileSelect = useCallback((file, errorMessage) => {
    if (errorMessage) {
      setError(errorMessage);
      setUploadState('error');
      return;
    }

    if (!file) {
      resetUploadState();
      return;
    }

    setSelectedFile(file);
    setError('');
    setUploadState('processing');
    setProcessingStatus('parsing');
    setProcessingProgress(0);

    // Parse CSV file
    Papa?.parse(file, {
      complete: (results) => {
        setTimeout(() => {
          setProcessingProgress(50);
          setProcessingStatus('validating');
          
          setTimeout(() => {
            setProcessingProgress(100);
            setProcessingStatus('complete');
            
            setTimeout(() => {
              setCsvData(results?.data);
              setUploadState('uploaded');
              setProcessingStatus('');
              setProcessingProgress(0);
            }, 500);
          }, 1000);
        }, 1000);
      },
      error: (error) => {
        setError(`Failed to parse CSV: ${error?.message}`);
        setUploadState('error');
        setProcessingStatus('error');
      },
      header: false,
      skipEmptyLines: true
    });
  }, []);

  const handleProcessData = useCallback(() => {
    if (!csvData || csvData?.length < 2) {
      setError('CSV file must contain at least a header row and one data row');
      return;
    }

    setUploadState('processing');
    setProcessingStatus('mapping');
    setProcessingProgress(0);

    // Simulate processing with progress updates
    const processSteps = [
      { status: 'mapping', progress: 33, delay: 800 },
      { status: 'validating', progress: 66, delay: 800 },
      { status: 'complete', progress: 100, delay: 500 }
    ];

    let currentStep = 0;
    const processNextStep = () => {
      if (currentStep < processSteps?.length) {
        const step = processSteps?.[currentStep];
        setProcessingStatus(step?.status);
        setProcessingProgress(step?.progress);
        
        setTimeout(() => {
          currentStep++;
          if (currentStep < processSteps?.length) {
            processNextStep();
          } else {
            // Process complete - map CSV data to LCA fields
            const mapped = mapCsvToLcaFields(csvData);
            setProcessedData(mapped);
            setUploadState('processed');
            setProcessingStatus('');
            setProcessingProgress(0);
          }
        }, step?.delay);
      }
    };

    processNextStep();
  }, [csvData]);

  const mapCsvToLcaFields = (data) => {
    if (!data || data?.length < 2) return [];

    const headers = data?.[0]?.map(h => h?.toLowerCase()?.trim());
    const rows = data?.slice(1);

    return rows?.map(row => {
      const mapped = {};

      headers?.forEach((header, index) => {
        const value = row?.[index]?.trim() || '';
        
        // Map common CSV headers to LCA fields
        if (header?.includes('material') || header?.includes('name')) {
          mapped.materialName = value;
        } else if (header?.includes('unit') || header?.includes('functional')) {
          mapped.functionalUnit = value || '1 tonne';
        } else if (header?.includes('energy') || header?.includes('kwh')) {
          mapped.energyConsumption = value;
        } else if (header?.includes('fuel') || header?.includes('type')) {
          mapped.fuelType = value;
        } else if (header?.includes('transport') || header?.includes('mode')) {
          mapped.transportMode = value;
        } else if (header?.includes('distance') || header?.includes('km')) {
          mapped.distance = value;
        } else if (header?.includes('process') || header?.includes('route')) {
          mapped.processRoute = value;
        } else if (header?.includes('yield') || header?.includes('percent')) {
          mapped.processYield = value;
        }
      });

      return mapped;
    })?.filter(row => Object.keys(row)?.length > 0);
  };

  const resetUploadState = () => {
    setUploadState('idle');
    setSelectedFile(null);
    setCsvData(null);
    setProcessedData(null);
    setError('');
    setProcessingStatus('');
    setProcessingProgress(0);
  };

  const handleClearFile = () => {
    resetUploadState();
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Header />
      
      <main className="pt-16">
        <div className="container mx-auto px-6 py-8">
          {/* Page Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/10 rounded-full mb-4">
              <span className="text-3xl">📂</span>
            </div>
            <h1 className="text-3xl font-bold text-white mb-2">
              CSV Upload Interface
            </h1>
            <p className="text-white/80 max-w-2xl mx-auto">
              Upload your CSV file to automatically populate LCA data fields. 
              Our system will parse and map your data to the appropriate form fields.
            </p>
          </div>

          {/* Main Content */}
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Upload Zone - Show when idle or error */}
            {(uploadState === 'idle' || uploadState === 'error') && (
              <div className="bg-white rounded-lg card-shadow p-6">
                <FileUploadZone
                  onFileSelect={handleFileSelect}
                  isProcessing={uploadState === 'processing'}
                  error={uploadState === 'error' ? error : ''}
                />
              </div>
            )}

            {/* Processing Status */}
            {uploadState === 'processing' && processingStatus && (
              <div className="bg-white rounded-lg card-shadow p-6">
                <ProcessingStatus
                  status={processingStatus}
                  progress={processingProgress}
                  message={error}
                />
              </div>
            )}

            {/* Data Preview */}
            {uploadState === 'uploaded' && csvData && (
              <div className="bg-white rounded-lg card-shadow">
                <DataPreviewTable
                  data={csvData}
                  fileName={selectedFile?.name}
                  onProcess={handleProcessData}
                  onClear={handleClearFile}
                  isProcessing={uploadState === 'processing'}
                />
              </div>
            )}

            {/* Success Confirmation */}
            {uploadState === 'processed' && processedData && (
              <div className="bg-white rounded-lg card-shadow">
                <SuccessConfirmation
                  processedData={processedData}
                  fileName={selectedFile?.name}
                  onStartOver={resetUploadState}
                />
              </div>
            )}
          </div>

          {/* Help Section */}
          <div className="max-w-4xl mx-auto mt-12">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h2 className="text-xl font-semibold text-white mb-4">
                CSV Format Guidelines
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-white/80">
                <div>
                  <h3 className="font-medium text-white mb-2">Recommended Headers</h3>
                  <ul className="space-y-1 text-sm">
                    <li>• Material Name or Product Name</li>
                    <li>• Functional Unit (e.g., "1 tonne", "1 kg")</li>
                    <li>• Energy Consumption (kWh)</li>
                    <li>• Fuel Type (Coal, Gas, Oil, Biomass)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium text-white mb-2">Transport & Process</h3>
                  <ul className="space-y-1 text-sm">
                    <li>• Transport Mode (Truck, Rail, Ship)</li>
                    <li>• Distance (km)</li>
                    <li>• Process Route (Primary, Secondary, Mix)</li>
                    <li>• Process Yield (%)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CSVUploadInterface;