import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DataPreviewTable = ({ data, fileName, onProcess, onClear, isProcessing }) => {
  const [showAllRows, setShowAllRows] = useState(false);
  
  if (!data || !data?.length) return null;

  const headers = data?.[0];
  const rows = data?.slice(1);
  const displayRows = showAllRows ? rows : rows?.slice(0, 5);

  const formatCellValue = (value) => {
    if (value === null || value === undefined || value === '') {
      return <span className="text-muted-foreground italic">empty</span>;
    }
    return String(value)?.length > 50 ? `${String(value)?.substring(0, 50)}...` : String(value);
  };

  const getColumnMapping = (header) => {
    const lowerHeader = header?.toLowerCase();
    if (lowerHeader?.includes('material') || lowerHeader?.includes('name')) {
      return { field: 'Material Name', color: 'text-primary' };
    }
    if (lowerHeader?.includes('unit') || lowerHeader?.includes('functional')) {
      return { field: 'Functional Unit', color: 'text-secondary' };
    }
    if (lowerHeader?.includes('energy') || lowerHeader?.includes('kwh')) {
      return { field: 'Energy Consumption', color: 'text-accent' };
    }
    if (lowerHeader?.includes('fuel') || lowerHeader?.includes('type')) {
      return { field: 'Fuel Type', color: 'text-warning' };
    }
    if (lowerHeader?.includes('transport') || lowerHeader?.includes('mode')) {
      return { field: 'Transport Mode', color: 'text-success' };
    }
    if (lowerHeader?.includes('distance') || lowerHeader?.includes('km')) {
      return { field: 'Distance', color: 'text-error' };
    }
    if (lowerHeader?.includes('process') || lowerHeader?.includes('route')) {
      return { field: 'Process Route', color: 'text-primary' };
    }
    if (lowerHeader?.includes('yield') || lowerHeader?.includes('percent')) {
      return { field: 'Process Yield', color: 'text-secondary' };
    }
    return { field: 'Unmapped', color: 'text-muted-foreground' };
  };

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Icon name="FileText" size={20} className="text-success" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground">Data Preview</h3>
              <p className="text-sm text-muted-foreground">
                {fileName} • {rows?.length} rows, {headers?.length} columns
              </p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              iconName="RotateCcw"
              onClick={onClear}
              disabled={isProcessing}
            >
              Choose Different File
            </Button>
            <Button
              variant="default"
              size="sm"
              iconName="ArrowRight"
              iconPosition="right"
              onClick={onProcess}
              loading={isProcessing}
            >
              Process Data
            </Button>
          </div>
        </div>
      </div>
      {/* Column Mapping Info */}
      <div className="p-4 bg-primary/5 border-b border-border">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="MapPin" size={16} className="text-primary" />
          <span className="text-sm font-medium text-foreground">Column Mapping Preview</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {headers?.map((header, index) => {
            const mapping = getColumnMapping(header);
            return (
              <div key={index} className="flex items-center space-x-1 text-xs">
                <span className="px-2 py-1 bg-background rounded border">
                  {header}
                </span>
                <Icon name="ArrowRight" size={12} className="text-muted-foreground" />
                <span className={`px-2 py-1 rounded font-medium ${mapping?.color}`}>
                  {mapping?.field}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider w-12">
                Row
              </th>
              {headers?.map((header, index) => (
                <th key={index} className="px-4 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider min-w-32">
                  <div className="flex flex-col space-y-1">
                    <span className="truncate">{header}</span>
                    <span className={`text-xs font-normal ${getColumnMapping(header)?.color}`}>
                      {getColumnMapping(header)?.field}
                    </span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {displayRows?.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-muted/30 transition-smooth">
                <td className="px-4 py-3 text-sm text-muted-foreground font-mono">
                  {rowIndex + 1}
                </td>
                {row?.map((cell, cellIndex) => (
                  <td key={cellIndex} className="px-4 py-3 text-sm text-foreground font-mono">
                    {formatCellValue(cell)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Footer */}
      <div className="p-4 border-t border-border bg-muted/30">
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            {showAllRows ? (
              `Showing all ${rows?.length} rows`
            ) : (
              `Showing first 5 of ${rows?.length} rows`
            )}
          </div>
          
          {rows?.length > 5 && (
            <Button
              variant="ghost"
              size="sm"
              iconName={showAllRows ? "ChevronUp" : "ChevronDown"}
              iconPosition="right"
              onClick={() => setShowAllRows(!showAllRows)}
            >
              {showAllRows ? 'Show Less' : 'Show All Rows'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default DataPreviewTable;