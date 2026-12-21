import React from 'react';

interface BreadcrumbBarProps {
  breadcrumbs: string[];
  industry: string;
  industries: string[];
  syncing?: boolean;
  onIndustryChange: (value: string) => void;
  onSyncCloud?: () => void;
}

export const BreadcrumbBar: React.FC<BreadcrumbBarProps> = ({
  breadcrumbs,
  industry,
  industries,
  syncing = false,
  onIndustryChange,
  onSyncCloud,
}) => {
  return (
    <div className="bcbar">
      <div className="bc" id="bc">
        {breadcrumbs.map((crumb, idx) => (
          <span key={`${crumb}-${idx}`}>{crumb}</span>
        ))}
      </div>
      <span className="indw">
        Industry
        <select
          id="ind"
          value={industry}
          onChange={(e) => onIndustryChange(e.target.value)}
        >
          {industries.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        {onSyncCloud && (
          <button
            type="button"
            className="btn o sm"
            disabled={syncing}
            onClick={onSyncCloud}
            title="Save current workspace records to Cloud Firestore"
            style={{ marginLeft: 8, height: 28, whiteSpace: 'nowrap' }}
          >
            {syncing ? 'Saving…' : 'Save to Cloud'}
          </button>
        )}
      </span>
    </div>
  );
};
