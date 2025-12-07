import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProgressIndicator from '../../components/ui/ProgressIndicator';
import WorkflowNavigation from '../../components/ui/WorkflowNavigation';
import MaterialStep from './components/MaterialStep';
import FunctionalUnitStep from './components/FunctionalUnitStep';
import EnergyStep from './components/EnergyStep';
import TransportStep from './components/TransportStep';
import ProcessRouteStep from './components/ProcessRouteStep';
import WizardSummary from './components/WizardSummary';
import Button from '../../components/ui/Button';
import Icon from '../../components/AppIcon';

const ManualEntryWizard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Initialize form data with CSV data if available
  const [formData, setFormData] = useState(() => {
    const csvData = location?.state?.csvData;
    if (csvData && csvData?.length > 0) {
      const firstRow = csvData?.[0];
      return {
        material: {
          name: firstRow?.Material || ''
        },
        functionalUnit: {
          quantity: '1',
          unit: 'tonne'
        },
        energy: {
          consumption: firstRow?.energy || '',
          fuelType: '',
          efficiency: ''
        },
        transport: {
          mode: firstRow?.transport || '',
          distance: firstRow?.distance || '',
          loadFactor: '100',
          returnTrip: false
        },
        processRoute: {
          route: firstRow?.['process route'] || '',
          yield: '',
          recycledContent: '0',
          includeEndOfLife: false,
          wasteManagement: ''
        }
      };
    }
    return {
      material: {},
      functionalUnit: { quantity: '1', unit: 'tonne' },
      energy: {},
      transport: { loadFactor: '100', returnTrip: false },
      processRoute: { recycledContent: '0', includeEndOfLife: false }
    };
  });

  const [errors, setErrors] = useState({});

  const steps = [
    {
      title: 'Material',
      description: 'Specify material information',
      completed: currentStep > 0 && formData?.material?.name
    },
    {
      title: 'Functional Unit',
      description: 'Define reference unit',
      completed: currentStep > 1 && formData?.functionalUnit?.quantity && formData?.functionalUnit?.unit
    },
    {
      title: 'Energy',
      description: 'Energy consumption data',
      completed: currentStep > 2 && formData?.energy?.consumption && formData?.energy?.fuelType
    },
    {
      title: 'Transport',
      description: 'Transportation requirements',
      completed: currentStep > 3 && formData?.transport?.mode && formData?.transport?.distance
    },
    {
      title: 'Process Route',
      description: 'Production pathway',
      completed: currentStep > 4 && formData?.processRoute?.route && formData?.processRoute?.yield
    },
    {
      title: 'Review',
      description: 'Summary and submission',
      completed: false
    }
  ];

  const updateFormData = (section, data) => {
    setFormData(prev => ({
      ...prev,
      [section]: data
    }));
    
    // Clear errors for this section
    setErrors(prev => ({
      ...prev,
      [section]: {}
    }));
  };

  const validateCurrentStep = () => {
    const newErrors = {};
    
    switch (currentStep) {
      case 0: // Material
        if (!formData?.material?.name?.trim()) {
          newErrors.material = { name: 'Material name is required' };
        }
        break;
        
      case 1: // Functional Unit
        if (!formData?.functionalUnit?.quantity || parseFloat(formData?.functionalUnit?.quantity) <= 0) {
          newErrors.functionalUnit = { quantity: 'Valid quantity is required' };
        }
        if (!formData?.functionalUnit?.unit) {
          newErrors.functionalUnit = { ...newErrors?.functionalUnit, unit: 'Unit is required' };
        }
        break;
        
      case 2: // Energy
        if (!formData?.energy?.consumption || parseFloat(formData?.energy?.consumption) < 0) {
          newErrors.energy = { consumption: 'Valid energy consumption is required' };
        }
        if (!formData?.energy?.fuelType) {
          newErrors.energy = { ...newErrors?.energy, fuelType: 'Fuel type is required' };
        }
        break;
        
      case 3: // Transport
        if (!formData?.transport?.mode) {
          newErrors.transport = { mode: 'Transport mode is required' };
        }
        if (!formData?.transport?.distance || parseFloat(formData?.transport?.distance) <= 0) {
          newErrors.transport = { ...newErrors?.transport, distance: 'Valid distance is required' };
        }
        break;
        
      case 4: // Process Route
        if (!formData?.processRoute?.route) {
          newErrors.processRoute = { route: 'Process route is required' };
        }
        if (!formData?.processRoute?.yield || parseFloat(formData?.processRoute?.yield) <= 0 || parseFloat(formData?.processRoute?.yield) > 100) {
          newErrors.processRoute = { ...newErrors?.processRoute, yield: 'Valid yield percentage (1-100) is required' };
        }
        if (formData?.processRoute?.includeEndOfLife && !formData?.processRoute?.wasteManagement) {
          newErrors.processRoute = { ...newErrors?.processRoute, wasteManagement: 'Waste management method is required when end-of-life is included' };
        }
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateCurrentStep()) {
      if (currentStep < steps?.length - 1) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleStepClick = (stepIndex) => {
    // Allow navigation to completed steps or current step
    if (stepIndex <= currentStep) {
      setCurrentStep(stepIndex);
    }
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) return;
    
    setIsSubmitting(true);
    
    // Simulate API submission
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Mock successful submission
      console.log('LCA Assessment Data Submitted:', formData);
      setShowSuccessModal(true);
    } catch (error) {
      console.error('Submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSuccessClose = () => {
    setShowSuccessModal(false);
    navigate('/csv-upload-interface');
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 0:
        return <MaterialStep formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 1:
        return <FunctionalUnitStep formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 2:
        return <EnergyStep formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 3:
        return <TransportStep formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 4:
        return <ProcessRouteStep formData={formData} updateFormData={updateFormData} errors={errors} />;
      case 5:
        return <WizardSummary formData={formData} />;
      default:
        return null;
    }
  };

  const getNextButtonLabel = () => {
    if (currentStep === steps?.length - 1) return 'Submit Assessment';
    return 'Continue';
  };

  const isNextDisabled = () => {
    if (currentStep === steps?.length - 1) return false; // Allow submission on summary
    return false; // Validation happens in handleNext
  };

  // Show CSV data notification if available
  useEffect(() => {
    if (location?.state?.csvData) {
      // Could show a toast notification here
      console.log('CSV data auto-filled into form');
    }
  }, [location?.state]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header />
      <main className="pt-20 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-xl gradient-bg">
                <Icon name="Edit3" size={24} color="white" strokeWidth={2} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-foreground">Manual Entry Wizard</h1>
                <p className="text-muted-foreground">Guided LCA data collection process</p>
              </div>
            </div>
            
            {location?.state?.csvData && (
              <div className="bg-success/10 border border-success/20 rounded-lg p-3 max-w-md mx-auto">
                <div className="flex items-center space-x-2">
                  <Icon name="CheckCircle" size={16} className="text-success" />
                  <span className="text-sm font-medium text-success">
                    Form auto-filled with CSV data
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Progress Indicator */}
          <div className="mb-8">
            <ProgressIndicator
              steps={steps}
              currentStep={currentStep}
              onStepClick={handleStepClick}
            />
          </div>

          {/* Main Content */}
          <div className="bg-card border border-border rounded-xl card-shadow p-8 mb-6">
            {renderCurrentStep()}
          </div>

          {/* Navigation */}
          <WorkflowNavigation
            onPrevious={currentStep > 0 ? handlePrevious : null}
            onNext={currentStep === steps?.length - 1 ? handleSubmit : handleNext}
            onCancel={() => navigate('/csv-upload-interface')}
            previousLabel="Previous Step"
            nextLabel={getNextButtonLabel()}
            cancelLabel="Cancel"
            isNextDisabled={isNextDisabled()}
            isNextLoading={isSubmitting}
            showCancel={true}
            nextVariant={currentStep === steps?.length - 1 ? "default" : "default"}
          />
        </div>
      </main>
      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-xl p-6 max-w-md w-full card-shadow">
            <div className="text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-success/10 mx-auto mb-4">
                <Icon name="CheckCircle" size={32} className="text-success" />
              </div>
              
              <h3 className="text-xl font-semibold text-foreground mb-2">
                Assessment Submitted Successfully!
              </h3>
              
              <p className="text-muted-foreground mb-6">
                Your LCA data has been processed and saved. You can now view the environmental 
                impact analysis and generate reports.
              </p>
              
              <div className="space-y-3">
                <Button
                  variant="default"
                  fullWidth
                  onClick={handleSuccessClose}
                  iconName="ArrowRight"
                  iconPosition="right"
                >
                  Continue to Dashboard
                </Button>
                
                <Button
                  variant="outline"
                  fullWidth
                  onClick={() => {
                    setShowSuccessModal(false);
                    setCurrentStep(0);
                    setFormData({
                      material: {},
                      functionalUnit: { quantity: '1', unit: 'tonne' },
                      energy: {},
                      transport: { loadFactor: '100', returnTrip: false },
                      processRoute: { recycledContent: '0', includeEndOfLife: false }
                    });
                  }}
                  iconName="Plus"
                  iconPosition="left"
                >
                  Start New Assessment
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManualEntryWizard;