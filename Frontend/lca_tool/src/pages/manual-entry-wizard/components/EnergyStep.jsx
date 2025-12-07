import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const EnergyStep = ({ formData, updateFormData, errors }) => {
  const fuelTypeOptions = [
    { value: 'coal', label: 'Coal', description: 'High carbon intensity' },
    { value: 'gas', label: 'Natural Gas', description: 'Medium carbon intensity' },
    { value: 'oil', label: 'Oil/Petroleum', description: 'High carbon intensity' },
    { value: 'biomass', label: 'Biomass', description: 'Renewable source' },
    { value: 'electricity_grid', label: 'Grid Electricity', description: 'Mixed energy sources' },
    { value: 'renewable', label: 'Renewable Energy', description: 'Solar, Wind, Hydro' }
  ];

  const handleConsumptionChange = (e) => {
    updateFormData('energy', {
      ...formData?.energy,
      consumption: e?.target?.value
    });
  };

  const handleFuelTypeChange = (value) => {
    updateFormData('energy', {
      ...formData?.energy,
      fuelType: value
    });
  };

  const handleEfficiencyChange = (e) => {
    updateFormData('energy', {
      ...formData?.energy,
      efficiency: e?.target?.value
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Energy Consumption</h2>
        <p className="text-muted-foreground">
          Specify energy requirements per functional unit
        </p>
      </div>
      <div className="max-w-md mx-auto space-y-4">
        <Input
          label="Energy Consumption (kWh)"
          type="number"
          name="consumption"
          placeholder="100"
          value={formData?.energy?.consumption || ''}
          onChange={handleConsumptionChange}
          error={errors?.energy?.consumption}
          required
          min="0"
          step="0.1"
          description="Energy consumed per functional unit"
        />

        <Select
          label="Primary Fuel Type"
          options={fuelTypeOptions}
          value={formData?.energy?.fuelType || ''}
          onChange={handleFuelTypeChange}
          error={errors?.energy?.fuelType}
          required
          placeholder="Select fuel type"
          description="Choose the primary energy source"
        />

        <Input
          label="Energy Efficiency (%)"
          type="number"
          name="efficiency"
          placeholder="85"
          value={formData?.energy?.efficiency || ''}
          onChange={handleEfficiencyChange}
          error={errors?.energy?.efficiency}
          min="1"
          max="100"
          step="0.1"
          description="Optional: Process energy efficiency percentage"
        />
      </div>
      <div className="bg-warning/5 border border-warning/20 rounded-lg p-4 max-w-md mx-auto">
        <div className="flex items-start space-x-3">
          <div className="text-warning mt-1">
            <span className="text-lg">⚡</span>
          </div>
          <div>
            <h4 className="font-medium text-warning mb-1">Energy Impact</h4>
            <p className="text-sm text-warning/80">
              Energy consumption is typically one of the largest contributors to environmental impact. 
              Include all direct and indirect energy uses in your process.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnergyStep;