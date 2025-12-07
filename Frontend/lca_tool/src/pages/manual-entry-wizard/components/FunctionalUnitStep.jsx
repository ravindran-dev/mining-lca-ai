import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const FunctionalUnitStep = ({ formData, updateFormData, errors }) => {
  const unitOptions = [
    { value: 'tonne', label: 'Tonne (1000 kg)' },
    { value: 'kg', label: 'Kilogram' },
    { value: 'pound', label: 'Pound (lb)' },
    { value: 'm3', label: 'Cubic Meter (m³)' },
    { value: 'liter', label: 'Liter' },
    { value: 'piece', label: 'Piece/Unit' }
  ];

  const handleQuantityChange = (e) => {
    updateFormData('functionalUnit', {
      ...formData?.functionalUnit,
      quantity: e?.target?.value
    });
  };

  const handleUnitChange = (value) => {
    updateFormData('functionalUnit', {
      ...formData?.functionalUnit,
      unit: value
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Functional Unit</h2>
        <p className="text-muted-foreground">
          Define the reference unit for your LCA calculations
        </p>
      </div>
      <div className="max-w-md mx-auto space-y-4">
        <Input
          label="Quantity"
          type="number"
          name="quantity"
          placeholder="1"
          value={formData?.functionalUnit?.quantity ?? ''}
          onChange={handleQuantityChange}
          error={errors?.functionalUnit?.quantity}
          required
          min="0.01"
          step="0.01"
          description="Enter the quantity for assessment"
        />

        <Select
          label="Unit of Measurement"
          options={unitOptions}
          value={formData?.functionalUnit?.unit || 'tonne'}
          onChange={handleUnitChange}
          error={errors?.functionalUnit?.unit}
          required
          placeholder="Select unit"
          description="Choose the appropriate measurement unit"
        />
      </div>
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 max-w-md mx-auto">
        <div className="flex items-start space-x-3">
          <div className="text-primary mt-1">
            <span className="text-lg">📏</span>
          </div>
          <div>
            <h4 className="font-medium text-primary mb-1">Functional Unit</h4>
            <p className="text-sm text-primary/80">
              The functional unit serves as the reference for all environmental impact calculations. 
              It should represent a clear, measurable output of your system.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FunctionalUnitStep;