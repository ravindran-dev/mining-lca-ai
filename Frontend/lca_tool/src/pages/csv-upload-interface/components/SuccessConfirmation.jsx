import React, { useState } from 'react';
import { getPrediction } from '../../../utils/api';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SuccessConfirmation = ({ processedData, fileName, onStartOver }) => {
  const navigate = useNavigate();
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    try {
      // Send the first record for prediction as an example
      const result = await getPrediction(processedData[0]);
      if (result.prediction !== undefined) {
        setPrediction(result.prediction);
      } else {
        setError(result.error || 'No prediction returned');
      }
    } catch (e) {
      setError('Failed to get prediction');
    }
    setLoading(false);
  };

  const handleProceedToForm = () => {
    navigate('/manual-entry-wizard', { state: { csvData: processedData } });
  };

  const getDataSummary = () => {
    if (!processedData) return null;

    const summary = {
      totalRows: processedData?.length,
      mappedFields: 0,
      materials: new Set(),
      energyValues: [],
      transportModes: new Set()
    };

    processedData?.forEach(row => {
      if (row?.materialName) {
        summary.mappedFields++;
        summary?.materials?.add(row?.materialName);
      }
      if (row?.energyConsumption) {
        summary?.energyValues?.push(parseFloat(row?.energyConsumption) || 0);
      }
      if (row?.transportMode) {
        summary?.transportModes?.add(row?.transportMode);
      }
    });

    return summary;
  };

  const summary = getDataSummary();

  return (
    <div className="bg-card border border-success/20 rounded-lg overflow-hidden">
      {/* Success Header */}
      <div className="p-6 bg-success/10 border-b border-success/20">
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-success/20 rounded-full">
            <Icon name="CheckCircle" size={32} className="text-success" />
          </div>
          <div>
            <h2 className="text-xl font-semibold text-success">Processing Complete!</h2>
            <p className="text-success/80 mt-1">
              Your CSV data has been successfully processed and mapped to LCA fields
            </p>
          </div>
        </div>
      </div>
      {/* File Info */}
      <div className="p-6 border-b border-border">
        <div className="flex items-center space-x-3">
          <Icon name="FileText" size={20} className="text-primary" />
          <div>
            <div className="font-medium text-foreground">{fileName}</div>
            <div className="text-sm text-muted-foreground">
              Processed on {new Date()?.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
          </div>
        </div>
      </div>
      {/* Data Summary */}
      {summary && (
        <div className="p-6 border-b border-border">
          <h3 className="font-semibold text-foreground mb-4">Data Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-primary/10 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <Icon name="Database" size={16} className="text-primary" />
                <span className="text-sm text-primary font-medium">Total Records</span>
              </div>
              <div className="text-2xl font-bold text-primary mt-1">
                {summary?.totalRows}
              </div>
            </div>

            <div className="bg-secondary/10 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <Icon name="Package" size={16} className="text-secondary" />
                <span className="text-sm text-secondary font-medium">Materials</span>
              </div>
              <div className="text-2xl font-bold text-secondary mt-1">
                {summary?.materials?.size}
              </div>
            </div>

            <div className="bg-accent/10 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <Icon name="Zap" size={16} className="text-accent" />
                <span className="text-sm text-accent font-medium">Avg Energy</span>
              </div>
              <div className="text-2xl font-bold text-accent mt-1">
                {summary?.energyValues?.length > 0 
                  ? Math.round(summary?.energyValues?.reduce((a, b) => a + b, 0) / summary?.energyValues?.length)
                  : 0
                } kWh
              </div>
            </div>

            <div className="bg-warning/10 rounded-lg p-4">
              <div className="flex items-center space-x-2">
                <Icon name="Truck" size={16} className="text-warning" />
                <span className="text-sm text-warning font-medium">Transport Modes</span>
              </div>
              <div className="text-2xl font-bold text-warning mt-1">
                {summary?.transportModes?.size}
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Field Mapping Preview */}
      <div className="p-6 border-b border-border">
        <h3 className="font-semibold text-foreground mb-4">Field Mapping Preview</h3>
        <div className="space-y-3">
          {processedData && processedData?.slice(0, 3)?.map((row, index) => (
            <div key={index} className="bg-muted/30 rounded-lg p-4">
              <div className="text-sm font-medium text-foreground mb-2">
                Record {index + 1}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                <div>
                  <span className="text-muted-foreground">Material:</span>
                  <span className="ml-2 font-medium text-foreground">
                    {row?.materialName || 'Not specified'}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Unit:</span>
                  <span className="ml-2 font-medium text-foreground">
                    {row?.functionalUnit || '1 tonne'}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Energy:</span>
                  <span className="ml-2 font-medium text-foreground">
                    {row?.energyConsumption ? `${row?.energyConsumption} kWh` : 'Not specified'}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground">Transport:</span>
                  <span className="ml-2 font-medium text-foreground">
                    {row?.transportMode || 'Not specified'}
                  </span>
                </div>
              </div>
            </div>
          ))}
          
          {processedData && processedData?.length > 3 && (
            <div className="text-center text-sm text-muted-foreground">
              ... and {processedData?.length - 3} more records
            </div>
          )}
        </div>
      </div>
      {/* Actions */}
      <div className="p-6">
        <div className="flex flex-col sm:flex-row gap-3 justify-between">
          <Button
            variant="outline"
            iconName="RotateCcw"
            iconPosition="left"
            onClick={onStartOver}
          >
            Process Different File
          </Button>
          <div className="flex gap-3">
            <Button
              variant="secondary"
              iconName="Download"
              iconPosition="left"
              onClick={() => {
                const dataStr = JSON.stringify(processedData, null, 2);
                const dataBlob = new Blob([dataStr], { type: 'application/json' });
                const url = URL.createObjectURL(dataBlob);
                const link = document.createElement('a');
                link.href = url;
                link.download = 'processed-lca-data.json';
                link?.click();
                URL.revokeObjectURL(url);
              }}
            >
              Download Data
            </Button>
            <Button
              variant="default"
              iconName="Zap"
              iconPosition="left"
              onClick={handlePredict}
              disabled={loading || !processedData?.length}
            >
              {loading ? 'Predicting...' : 'Get ML Prediction'}
            </Button>
            <Button
              variant="default"
              iconName="ArrowRight"
              iconPosition="right"
              onClick={handleProceedToForm}
            >
              Continue to Form
            </Button>
          </div>
        </div>
        {prediction !== null && (
          <div className="mt-4 text-success font-semibold">ML Prediction: {prediction}</div>
        )}
        {error && (
          <div className="mt-4 text-danger font-semibold">Error: {error}</div>
        )}
      </div>
    </div>
  );
};

export default SuccessConfirmation;