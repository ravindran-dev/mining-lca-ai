import React from 'react';
import Button from './Button';

const WorkflowNavigation = ({
  onPrevious = null,
  onNext = null,
  onCancel = null,
  previousLabel = "Previous",
  nextLabel = "Next",
  cancelLabel = "Cancel",
  isNextDisabled = false,
  isPreviousDisabled = false,
  isNextLoading = false,
  showCancel = false,
  nextVariant = "default",
  className = "",
  currentStep = 1,
  totalSteps = 6
}) => {
  return (
    <div className={`flex items-center justify-between pt-6 border-t border-border ${className}`}>
      {/* Left Side - Previous/Cancel */}
      <div className="flex items-center space-x-3">
        {showCancel && onCancel && (
          <Button
            variant="ghost"
            onClick={onCancel}
            iconName="X"
            iconPosition="left"
          >
            {cancelLabel}
          </Button>
        )}
        
        {onPrevious && (
          <Button
            variant="outline"
            onClick={onPrevious}
            disabled={isPreviousDisabled}
            iconName="ChevronLeft"
            iconPosition="left"
          >
            {previousLabel}
          </Button>
        )}
      </div>



      {/* Right Side - Next */}
      <div className="flex items-center space-x-3">
        {onNext && (
          <Button
            variant={nextVariant}
            onClick={onNext}
            disabled={isNextDisabled}
            loading={isNextLoading}
            iconName="ChevronRight"
            iconPosition="right"
          >
            {nextLabel}
          </Button>
        )}
      </div>
    </div>
  );
};

export default WorkflowNavigation;