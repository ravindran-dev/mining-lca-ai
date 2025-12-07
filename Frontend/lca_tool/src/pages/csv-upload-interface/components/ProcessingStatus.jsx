import React from 'react';
import Icon from '../../../components/AppIcon';

const ProcessingStatus = ({ status, progress, message }) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'parsing':
        return 'FileText';
      case 'validating':
        return 'CheckCircle';
      case 'mapping':
        return 'MapPin';
      case 'complete':
        return 'Check';
      case 'error':
        return 'AlertCircle';
      default:
        return 'Loader2';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'complete':
        return 'text-success';
      case 'error':
        return 'text-error';
      default:
        return 'text-primary';
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'parsing':
        return 'Parsing CSV file structure...';
      case 'validating':
        return 'Validating data integrity...';
      case 'mapping':
        return 'Mapping columns to LCA fields...';
      case 'complete':
        return 'Data processed successfully!';
      case 'error':
        return message || 'Processing failed';
      default:
        return 'Processing your file...';
    }
  };

  if (!status || status === 'idle') return null;

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center space-x-4">
        <div className={`${getStatusColor()}`}>
          <Icon 
            name={getStatusIcon()} 
            size={24} 
            className={status === 'parsing' || status === 'validating' || status === 'mapping' ? 'animate-spin' : ''} 
          />
        </div>
        
        <div className="flex-1">
          <div className={`font-medium ${getStatusColor()}`}>
            {getStatusMessage()}
          </div>
          
          {progress !== undefined && status !== 'complete' && status !== 'error' && (
            <div className="mt-2">
              <div className="w-full bg-muted rounded-full h-2">
                <div
                  className="bg-primary h-2 rounded-full transition-smooth"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {progress}% complete
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Processing Steps */}
      {(status === 'parsing' || status === 'validating' || status === 'mapping') && (
        <div className="mt-4 space-y-2">
          <div className={`flex items-center space-x-2 text-sm ${
            status === 'parsing' ? 'text-primary' : 'text-success'
          }`}>
            <Icon name={status === 'parsing' ? 'Loader2' : 'Check'} size={14} className={status === 'parsing' ? 'animate-spin' : ''} />
            <span>Parse CSV structure</span>
          </div>
          
          <div className={`flex items-center space-x-2 text-sm ${
            status === 'validating' ? 'text-primary' : 
            status === 'mapping' || status === 'complete' ? 'text-success' : 'text-muted-foreground'
          }`}>
            <Icon name={
              status === 'validating' ? 'Loader2' : 
              (status === 'mapping' || status === 'complete') ? 'Check' : 'Circle'
            } size={14} className={status === 'validating' ? 'animate-spin' : ''} />
            <span>Validate data integrity</span>
          </div>
          
          <div className={`flex items-center space-x-2 text-sm ${
            status === 'mapping' ? 'text-primary' : 
            status === 'complete' ? 'text-success' : 'text-muted-foreground'
          }`}>
            <Icon name={
              status === 'mapping' ? 'Loader2' : 
              status === 'complete' ? 'Check' : 'Circle'
            } size={14} className={status === 'mapping' ? 'animate-spin' : ''} />
            <span>Map columns to LCA fields</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProcessingStatus;