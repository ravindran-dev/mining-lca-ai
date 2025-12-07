import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const TransportStep = ({ formData, updateFormData, errors }) => {
  const transportModeOptions = [
    { value: 'truck', label: 'Truck', description: 'Road transport - flexible, higher emissions' },
    { value: 'rail', label: 'Rail', description: 'Railway transport - efficient for bulk goods' },
    { value: 'ship', label: 'Ship', description: 'Maritime transport - lowest emissions per km' },
    { value: 'air', label: 'Air Freight', description: 'Fastest but highest emissions' },
    { value: 'pipeline', label: 'Pipeline', description: 'For liquids and gases' },
    { value: 'multimodal', label: 'Multimodal', description: 'Combination of transport modes' }
  ];

  const loadFactorOptions = [
    { value: '100', label: '100% - Full Load' },
    { value: '75', label: '75% - Mostly Full' },
    { value: '50', label: '50% - Half Load' },
    { value: '25', label: '25% - Quarter Load' }
  ];

  const handleModeChange = (value) => {
    updateFormData('transport', {
      ...formData?.transport,
      mode: value
    });
  };

  const handleDistanceChange = (e) => {
    updateFormData('transport', {
      ...formData?.transport,
      distance: e?.target?.value
    });
  };

  const handleLoadFactorChange = (value) => {
    updateFormData('transport', {
      ...formData?.transport,
      loadFactor: value
    });
  };

  const handleReturnTripChange = (e) => {
    updateFormData('transport', {
      ...formData?.transport,
      returnTrip: e?.target?.checked
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Transportation</h2>
        <p className="text-muted-foreground">
          Define transport requirements for material movement
        </p>
      </div>
      <div className="max-w-md mx-auto space-y-4">
        <Select
          label="Transport Mode"
          options={transportModeOptions}
          value={formData?.transport?.mode || ''}
          onChange={handleModeChange}
          error={errors?.transport?.mode}
          required
          placeholder="Select transport mode"
          description="Choose the primary transportation method"
        />

        <Input
          label="Distance (km)"
          type="number"
          name="distance"
          placeholder="500"
          value={formData?.transport?.distance || ''}
          onChange={handleDistanceChange}
          error={errors?.transport?.distance}
          required
          min="0.1"
          step="0.1"
          description="Total transport distance in kilometers"
        />

        <Select
          label="Load Factor"
          options={loadFactorOptions}
          value={formData?.transport?.loadFactor || '100'}
          onChange={handleLoadFactorChange}
          error={errors?.transport?.loadFactor}
          placeholder="Select load factor"
          description="Vehicle capacity utilization percentage"
        />

        <div className="flex items-center space-x-3 p-3 bg-muted/30 rounded-lg">
          <input
            type="checkbox"
            id="returnTrip"
            checked={formData?.transport?.returnTrip || false}
            onChange={handleReturnTripChange}
            className="w-4 h-4 text-primary border-border rounded focus:ring-primary"
          />
          <label htmlFor="returnTrip" className="text-sm font-medium text-foreground">
            Include return trip (empty vehicle)
          </label>
        </div>
      </div>
      <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4 max-w-md mx-auto">
        <div className="flex items-start space-x-3">
          <div className="text-secondary mt-1">
            <span className="text-lg">🚛</span>
          </div>
          <div>
            <h4 className="font-medium text-secondary mb-1">Transport Impact</h4>
            <p className="text-sm text-secondary/80">
              Transportation can significantly impact your LCA results. Consider the most 
              representative transport scenario for your material flow.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransportStep;