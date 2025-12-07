import React from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';

const ProcessRouteStep = ({ formData, updateFormData, errors }) => {
  const processRouteOptions = [
    { value: 'primary', label: 'Primary Production', description: 'From raw materials/virgin resources' },
    { value: 'secondary', label: 'Secondary Production', description: 'From recycled materials' },
    { value: 'mix', label: 'Mixed Route', description: 'Combination of primary and secondary' },
    { value: 'tertiary', label: 'Tertiary Processing', description: 'Further processing/refinement' }
  ];

  const wasteManagementOptions = [
    { value: 'landfill', label: 'Landfill' },
    { value: 'incineration', label: 'Incineration with Energy Recovery' },
    { value: 'recycling', label: 'Material Recycling' },
    { value: 'composting', label: 'Composting/Biodegradation' },
    { value: 'reuse', label: 'Direct Reuse' }
  ];

  const handleRouteChange = (value) => {
    updateFormData('processRoute', {
      ...formData?.processRoute,
      route: value
    });
  };

  const handleYieldChange = (e) => {
    updateFormData('processRoute', {
      ...formData?.processRoute,
      yield: e?.target?.value
    });
  };

  const handleRecycledContentChange = (e) => {
    updateFormData('processRoute', {
      ...formData?.processRoute,
      recycledContent: e?.target?.value
    });
  };

  const handleWasteManagementChange = (value) => {
    updateFormData('processRoute', {
      ...formData?.processRoute,
      wasteManagement: value
    });
  };

  const handleEndOfLifeChange = (checked) => {
    updateFormData('processRoute', {
      ...formData?.processRoute,
      includeEndOfLife: checked
    });
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Process Route</h2>
        <p className="text-muted-foreground">
          Define the production pathway and end-of-life considerations
        </p>
      </div>
      <div className="max-w-md mx-auto space-y-4">
        <Select
          label="Process Route"
          options={processRouteOptions}
          value={formData?.processRoute?.route || ''}
          onChange={handleRouteChange}
          error={errors?.processRoute?.route}
          required
          placeholder="Select process route"
          description="Choose the primary production pathway"
        />

        <Input
          label="Process Yield (%)"
          type="number"
          name="yield"
          placeholder="95"
          value={formData?.processRoute?.yield || ''}
          onChange={handleYieldChange}
          error={errors?.processRoute?.yield}
          required
          min="1"
          max="100"
          step="0.1"
          description="Percentage of input material that becomes useful output"
        />

        <Input
          label="Recycled Content (%)"
          type="number"
          name="recycledContent"
          placeholder="0"
          value={formData?.processRoute?.recycledContent || ''}
          onChange={handleRecycledContentChange}
          error={errors?.processRoute?.recycledContent}
          min="0"
          max="100"
          step="0.1"
          description="Percentage of recycled material in the input"
        />

        <Checkbox
          label="Include End-of-Life Assessment"
          description="Consider disposal, recycling, or reuse scenarios"
          checked={formData?.processRoute?.includeEndOfLife || false}
          onChange={(e) => handleEndOfLifeChange(e?.target?.checked)}
          className="mb-4"
        />

        {formData?.processRoute?.includeEndOfLife && (
          <Select
            label="Primary Waste Management"
            options={wasteManagementOptions}
            value={formData?.processRoute?.wasteManagement || ''}
            onChange={handleWasteManagementChange}
            error={errors?.processRoute?.wasteManagement}
            placeholder="Select waste management method"
            description="Primary end-of-life treatment method"
          />
        )}

        {/* Show percentage inputs if Mixed Route is selected */}
        {formData?.processRoute?.route === 'mix' && (
          <div className="space-y-2">
            <Input
              label="Primary Route (%)"
              type="number"
              name="primaryPercentage"
              placeholder="e.g. 60"
              value={formData?.processRoute?.primaryPercentage || ''}
              onChange={e => updateFormData('processRoute', {
                ...formData?.processRoute,
                primaryPercentage: e.target.value
              })}
              min="0"
              max="100"
              step="0.1"
              required
              description="Percentage of primary production in the mix"
            />
            <Input
              label="Secondary Route (%)"
              type="number"
              name="secondaryPercentage"
              placeholder="e.g. 40"
              value={formData?.processRoute?.secondaryPercentage || ''}
              onChange={e => updateFormData('processRoute', {
                ...formData?.processRoute,
                secondaryPercentage: e.target.value
              })}
              min="0"
              max="100"
              step="0.1"
              required
              description="Percentage of secondary production in the mix"
            />
          </div>
        )}
      </div>
      <div className="bg-success/5 border border-success/20 rounded-lg p-4 max-w-md mx-auto">
        <div className="flex items-start space-x-3">
          <div className="text-success mt-1">
            <span className="text-lg">🔄</span>
          </div>
          <div>
            <h4 className="font-medium text-success mb-1">Process Efficiency</h4>
            <p className="text-sm text-success/80">
              Higher process yields and recycled content typically result in lower environmental 
              impacts. Consider the full lifecycle from cradle to grave.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProcessRouteStep;