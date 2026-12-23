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
      {onSyncCloud && (
        <span className="indw">
          <button
            type="button"
            className="btn o sm"
            disabled={syncing}
            onClick={onSyncCloud}
            title="Save current workspace records to Cloud Firestore"
            style={{ height: 28, whiteSpace: 'nowrap' }}
          >
            {syncing ? 'Saving…' : 'Save to Cloud'}
          </button>
        </span>
      )}
    </div>
  );
};
