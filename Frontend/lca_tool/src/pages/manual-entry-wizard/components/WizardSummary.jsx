import React from 'react';
import Icon from '../../../components/AppIcon';

const WizardSummary = ({ formData }) => {
  const summaryItems = [
    {
      title: 'Material',
      icon: 'Package',
      data: [
        { label: 'Material Name', value: formData?.material?.name || 'Not specified' }
      ]
    },
    {
      title: 'Functional Unit',
      icon: 'Ruler',
      data: [
        { 
          label: 'Quantity & Unit', 
          value: `${formData?.functionalUnit?.quantity || '1'} ${formData?.functionalUnit?.unit || 'tonne'}` 
        }
      ]
    },
    {
      title: 'Energy',
      icon: 'Zap',
      data: [
        { label: 'Consumption', value: `${formData?.energy?.consumption || '0'} kWh` },
        { label: 'Fuel Type', value: formData?.energy?.fuelType || 'Not specified' },
        { label: 'Efficiency', value: formData?.energy?.efficiency ? `${formData?.energy?.efficiency}%` : 'Not specified' }
      ]
    },
    {
      title: 'Transport',
      icon: 'Truck',
      data: [
        { label: 'Mode', value: formData?.transport?.mode || 'Not specified' },
        { label: 'Distance', value: `${formData?.transport?.distance || '0'} km` },
        { label: 'Load Factor', value: `${formData?.transport?.loadFactor || '100'}%` },
        { label: 'Return Trip', value: formData?.transport?.returnTrip ? 'Yes' : 'No' }
      ]
    },
    {
      title: 'Process Route',
      icon: 'GitBranch',
      data: [
        { label: 'Route', value: formData?.processRoute?.route || 'Not specified' },
        { label: 'Yield', value: `${formData?.processRoute?.yield || '0'}%` },
        { label: 'Recycled Content', value: `${formData?.processRoute?.recycledContent || '0'}%` },
        { label: 'End-of-Life', value: formData?.processRoute?.includeEndOfLife ? 'Included' : 'Not included' }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-semibold text-foreground mb-2">Assessment Summary</h2>
        <p className="text-muted-foreground">
          Review your LCA data before submission
        </p>
      </div>
      <div className="space-y-4">
        {summaryItems?.map((section, index) => (
          <div key={index} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center space-x-3 mb-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary/10">
                <Icon name={section?.icon} size={16} className="text-primary" />
              </div>
              <h3 className="font-semibold text-foreground">{section?.title}</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 ml-11">
              {section?.data?.map((item, itemIndex) => (
                <div key={itemIndex} className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">{item?.label}:</span>
                  <span className="text-sm font-medium text-foreground">{item?.value}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="text-primary mt-1">
            <Icon name="Info" size={20} />
          </div>
          <div>
            <h4 className="font-medium text-primary mb-2">Ready for Assessment</h4>
            <p className="text-sm text-primary/80 mb-3">
              Your LCA data has been collected and is ready for environmental impact calculations. 
              The system will process your inputs to generate comprehensive sustainability metrics.
            </p>
            <div className="text-xs text-primary/70">
              <strong>Next Steps:</strong> Impact assessment, characterization, and results interpretation
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WizardSummary;