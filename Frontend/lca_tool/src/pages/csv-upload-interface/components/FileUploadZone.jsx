import React, { useRef, useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FileUploadZone = ({ onFileSelect, isProcessing, error }) => {
  const fileInputRef = useRef(null);
  const [isDragOver, setIsDragOver] = useState(false);

  const handleDragOver = (e) => {
    e?.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e?.preventDefault();
    setIsDragOver(false);
    
    const files = e?.dataTransfer?.files;
    if (files?.length > 0) {
      handleFileSelection(files?.[0]);
    }
  };

  const handleFileInputChange = (e) => {
    const files = e?.target?.files;
    if (files?.length > 0) {
      handleFileSelection(files?.[0]);
    }
  };

  const handleFileSelection = (file) => {
    // Validate file type
    if (!file?.name?.toLowerCase()?.endsWith('.csv')) {
      onFileSelect(null, 'Please select a valid CSV file');
      return;
    }

    // Validate file size (max 10MB)
    if (file?.size > 10 * 1024 * 1024) {
      onFileSelect(null, 'File size must be less than 10MB');
      return;
    }

    onFileSelect(file, null);
  };

  const openFileDialog = () => {
    fileInputRef?.current?.click();
  };

  return (
    <div className="w-full">
      <div
        className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-smooth cursor-pointer ${
          isDragOver
            ? 'border-primary bg-primary/5'
            : error
            ? 'border-error bg-error/5' :'border-border bg-muted/30 hover:border-primary hover:bg-primary/5'
        } ${isProcessing ? 'pointer-events-none opacity-50' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv"
          onChange={handleFileInputChange}
          className="hidden"
          disabled={isProcessing}
        />

        <div className="flex flex-col items-center space-y-4">
          {/* Upload Icon */}
          <div className={`p-4 rounded-full ${
            error ? 'bg-error/10' : 'bg-primary/10'
          }`}>
            <Icon 
              name={isProcessing ? "Loader2" : error ? "AlertCircle" : "Upload"} 
              size={32} 
              className={`${
                isProcessing ? 'animate-spin text-primary' : error ?'text-error' : 'text-primary'
              }`}
            />
          </div>

          {/* Upload Text */}
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">
              {isProcessing ? 'Processing CSV File...' : 'Upload CSV File'}
            </h3>
            <p className="text-muted-foreground max-w-md">
              {error ? (
                <span className="text-error">{error}</span>
              ) : isProcessing ? (
                'Please wait while we parse your data'
              ) : (
                'Drag and drop your CSV file here, or click to browse'
              )}
            </p>
          </div>

          {/* Action Button */}
          {!isProcessing && (
            <Button
              variant="outline"
              iconName="FolderOpen"
              iconPosition="left"
              onClick={(e) => {
                e?.stopPropagation();
                openFileDialog();
              }}
            >
              Browse Files
            </Button>
          )}
        </div>

        {/* Drag Overlay */}
        {isDragOver && (
          <div className="absolute inset-0 bg-primary/10 border-2 border-primary border-dashed rounded-lg flex items-center justify-center">
            <div className="text-primary font-medium">
              Drop your CSV file here
            </div>
          </div>
        )}
      </div>
      {/* File Requirements */}
      <div className="mt-4 p-4 bg-muted/50 rounded-lg">
        <h4 className="text-sm font-medium text-foreground mb-2">File Requirements:</h4>
        <ul className="text-sm text-muted-foreground space-y-1">
          <li className="flex items-center space-x-2">
            <Icon name="Check" size={14} className="text-success" />
            <span>CSV format only (.csv)</span>
          </li>
          <li className="flex items-center space-x-2">
            <Icon name="Check" size={14} className="text-success" />
            <span>Maximum file size: 10MB</span>
          </li>
          <li className="flex items-center space-x-2">
            <Icon name="Check" size={14} className="text-success" />
            <span>First row should contain column headers</span>
          </li>
          <li className="flex items-center space-x-2">
            <Icon name="Check" size={14} className="text-success" />
            <span>UTF-8 encoding recommended</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default FileUploadZone;