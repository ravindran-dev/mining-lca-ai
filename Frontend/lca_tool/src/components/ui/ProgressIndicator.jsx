import React from 'react';
import Icon from '../AppIcon';

const ProgressIndicator = ({ 
  steps = [], 
  currentStep = 0, 
  onStepClick = null,
  className = "" 
}) => {
  const handleStepClick = (stepIndex, step) => {
    if (onStepClick && (step?.completed || stepIndex <= currentStep)) {
      onStepClick(stepIndex);
    }
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Desktop Progress Indicator */}
      <div className="hidden md:flex items-center justify-between">
        {steps?.map((step, index) => (
          <div key={index} className="flex items-center flex-1">
            {/* Step Circle */}
            <div
              className={`relative flex items-center justify-center w-10 h-10 rounded-full border-2 transition-smooth cursor-pointer ${
                step?.completed
                  ? 'bg-success border-success text-success-foreground'
                  : index === currentStep
                  ? 'bg-primary border-primary text-primary-foreground'
                  : index < currentStep
                  ? 'bg-muted border-muted-foreground text-muted-foreground'
                  : 'bg-background border-border text-muted-foreground'
              } ${
                (step?.completed || index <= currentStep) && onStepClick
                  ? 'hover:scale-105' :''
              }`}
              onClick={() => handleStepClick(index, step)}
            >
              {step?.completed ? (
                <Icon name="Check" size={16} strokeWidth={2.5} />
              ) : (
                <span className="text-sm font-medium">{index + 1}</span>
              )}
            </div>

            {/* Step Label */}
            <div className="ml-3 flex-1">
              <div
                className={`text-sm font-medium transition-smooth ${
                  step?.completed
                    ? 'text-success'
                    : index === currentStep
                    ? 'text-primary' :'text-muted-foreground'
                } ${
                  (step?.completed || index <= currentStep) && onStepClick
                    ? 'cursor-pointer hover:opacity-80' :''
                }`}
                onClick={() => handleStepClick(index, step)}
              >
                {step?.title}
              </div>
              {step?.description && (
                <div className="text-xs text-muted-foreground mt-1">
                  {step?.description}
                </div>
              )}
            </div>

            {/* Connector Line */}
            {index < steps?.length - 1 && (
              <div className="flex-1 mx-4">
                <div
                  className={`h-0.5 transition-smooth ${
                    index < currentStep || step?.completed
                      ? 'bg-success' :'bg-border'
                  }`}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Mobile Progress Indicator */}
      <div className="md:hidden">
        {/* Current Step Display */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full border-2 ${
                steps?.[currentStep]?.completed
                  ? 'bg-success border-success text-success-foreground'
                  : 'bg-primary border-primary text-primary-foreground'
              }`}
            >
              {steps?.[currentStep]?.completed ? (
                <Icon name="Check" size={14} strokeWidth={2.5} />
              ) : (
                <span className="text-xs font-medium">{currentStep + 1}</span>
              )}
            </div>
            <div>
              <div className="text-sm font-medium text-foreground">
                {steps?.[currentStep]?.title}
              </div>
              <div className="text-xs text-muted-foreground">
                Step {currentStep + 1} of {steps?.length}
              </div>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div
            className="bg-primary h-2 rounded-full transition-smooth"
            style={{
              width: `${((currentStep + 1) / steps?.length) * 100}%`
            }}
          />
        </div>

        {/* Step List */}
        <div className="mt-4 space-y-2">
          {steps?.map((step, index) => (
            <div
              key={index}
              className={`flex items-center space-x-3 p-2 rounded-lg transition-smooth ${
                index === currentStep
                  ? 'bg-primary/10'
                  : step?.completed
                  ? 'bg-success/10' :'bg-transparent'
              } ${
                (step?.completed || index <= currentStep) && onStepClick
                  ? 'cursor-pointer hover:bg-muted' :''
              }`}
              onClick={() => handleStepClick(index, step)}
            >
              <div
                className={`flex items-center justify-center w-6 h-6 rounded-full border ${
                  step?.completed
                    ? 'bg-success border-success text-success-foreground'
                    : index === currentStep
                    ? 'bg-primary border-primary text-primary-foreground'
                    : 'bg-background border-border text-muted-foreground'
                }`}
              >
                {step?.completed ? (
                  <Icon name="Check" size={12} strokeWidth={2.5} />
                ) : (
                  <span className="text-xs">{index + 1}</span>
                )}
              </div>
              <div className="flex-1">
                <div
                  className={`text-sm ${
                    step?.completed
                      ? 'text-success font-medium'
                      : index === currentStep
                      ? 'text-primary font-medium' :'text-muted-foreground'
                  }`}
                >
                  {step?.title}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProgressIndicator;