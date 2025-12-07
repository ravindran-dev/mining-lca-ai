import React from 'react';
import Input from '../../../components/ui/Input';

const MaterialStep = ({ formData, updateFormData, errors }) => {
  const handleChange = (e) => {
    updateFormData('material', {
      ...formData?.material,
      [e?.target?.name]: e?.target?.value
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Material Information</h2>
        <p className="text-muted-foreground">
          Specify the primary material for your LCA assessment
        </p>
      </div>
      <div className="max-w-md mx-auto">
        <Input
          label="Material Name"
          type="text"
          name="name"
          placeholder="e.g., Steel, Aluminum, Concrete"
          value={formData?.material?.name || ''}
          onChange={handleChange}
          error={errors?.material?.name}
          required
          description="Enter the primary material being assessed"
          className="w-full"
        />
      </div>
      <div className="bg-muted/50 rounded-lg p-4 max-w-md mx-auto">
        <div className="flex items-start space-x-3">
          <div className="text-primary mt-1">
            <span className="text-lg">💡</span>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-1">Tip</h4>
            <p className="text-sm text-muted-foreground">
              Be specific with material names. Include grade, type, or composition when relevant 
              (e.g., "Stainless Steel 316L" instead of just "Steel").
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MaterialStep;