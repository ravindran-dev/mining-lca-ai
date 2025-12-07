import React from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const FileUploadStatus = ({
  status = 'idle', // 'idle', 'uploading', 'processing', 'success', 'error'
  fileName = '',
  fileSize = '',
  progress = 0,
  error = '',
  validationResults = null,
  previewData = null,
  onRetry = null,
  onClear = null,
  onPreviewToggle = null,
  showPreview = false,
  className = ""
}) => {
  const getStatusIcon = () => {
    switch (status) {
      case 'uploading': case'processing':
        return 'Loader2';
      case 'success':
        return 'CheckCircle';
      case 'error':
        return 'AlertCircle';
      default:
        return 'Upload';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return 'text-success';
      case 'error':
        return 'text-error';
      case 'uploading': case'processing':
        return 'text-primary';
      default:
        return 'text-muted-foreground';
    }
  };

  const getStatusMessage = () => {
    switch (status) {
      case 'uploading':
        return 'Uploading file...';
      case 'processing':
        return 'Processing CSV data...';
      case 'success':
        return 'File processed successfully';
      case 'error':
        return error || 'Upload failed';
      default:
        return 'Ready to upload';
    }
  };

  if (status === 'idle') {
    return null;
  }

  return (
    <div className={`bg-card border border-border rounded-lg p-4 space-y-4 ${className}`}>
      {/* File Info and Status */}
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3 flex-1">
          <div className={`mt-1 ${getStatusColor()}`}>
            <Icon 
              name={getStatusIcon()} 
              size={20} 
              className={status === 'uploading' || status === 'processing' ? 'animate-spin' : ''} 
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <span className="font-medium text-foreground truncate">{fileName}</span>
              {fileSize && (
                <span className="text-sm text-muted-foreground">({fileSize})</span>
              )}
            </div>
            
            <div className={`text-sm mt-1 ${getStatusColor()}`}>
              {getStatusMessage()}
            </div>

            {/* Progress Bar */}
            {(status === 'uploading' || status === 'processing') && (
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

        {/* Actions */}
        <div className="flex items-center space-x-2 ml-4">
          {status === 'error' && onRetry && (
            <Button variant="outline" size="sm" onClick={onRetry} iconName="RotateCcw">
              Retry
            </Button>
          )}
          
          {status === 'success' && previewData && (
            <Button 
              variant="outline" 
              size="sm" 
              onClick={onPreviewToggle}
              iconName={showPreview ? "ChevronUp" : "ChevronDown"}
            >
              {showPreview ? 'Hide' : 'Preview'}
            </Button>
          )}
          
          {onClear && (
            <Button variant="ghost" size="sm" onClick={onClear} iconName="X" />
          )}
        </div>
      </div>
      {/* Validation Results */}
      {validationResults && (
        <div className="space-y-2">
          {validationResults?.warnings?.length > 0 && (
            <div className="bg-warning/10 border border-warning/20 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="AlertTriangle" size={16} className="text-warning" />
                <span className="text-sm font-medium text-warning">
                  Warnings ({validationResults?.warnings?.length})
                </span>
              </div>
              <ul className="text-sm text-warning space-y-1">
                {validationResults?.warnings?.map((warning, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-warning/60">•</span>
                    <span>{warning}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {validationResults?.errors?.length > 0 && (
            <div className="bg-error/10 border border-error/20 rounded-lg p-3">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="AlertCircle" size={16} className="text-error" />
                <span className="text-sm font-medium text-error">
                  Errors ({validationResults?.errors?.length})
                </span>
              </div>
              <ul className="text-sm text-error space-y-1">
                {validationResults?.errors?.map((error, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-error/60">•</span>
                    <span>{error}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {validationResults?.summary && (
            <div className="bg-muted rounded-lg p-3">
              <div className="text-sm text-muted-foreground">
                <strong>Summary:</strong> {validationResults?.summary}
              </div>
            </div>
          )}
        </div>
      )}
      {/* Data Preview */}
      {showPreview && previewData && (
        <div className="border-t border-border pt-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-medium text-foreground">Data Preview</h4>
            <span className="text-sm text-muted-foreground">
              {previewData?.totalRows} rows found
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {previewData?.headers?.map((header, index) => (
                    <th key={index} className="text-left py-2 px-3 font-medium text-muted-foreground">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {previewData?.rows?.slice(0, 5)?.map((row, rowIndex) => (
                  <tr key={rowIndex} className="border-b border-border/50">
                    {row?.map((cell, cellIndex) => (
                      <td key={cellIndex} className="py-2 px-3 text-foreground font-mono text-xs">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {previewData?.totalRows > 5 && (
            <div className="text-xs text-muted-foreground mt-2 text-center">
              Showing first 5 rows of {previewData?.totalRows} total rows
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FileUploadStatus;