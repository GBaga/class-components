import React from 'react';
import { useSelectedItemsStore } from '../store/selectedItemsStore';
import { downloadCsv } from '../utils/downloadCsv';

const Flyout: React.FC = () => {
  const { selectedItems, unselectAll } = useSelectedItemsStore();
  const count = selectedItems.size;

  if (count === 0) {
    return null;
  }

  const handleDownload = () => {
    downloadCsv(selectedItems);
  };

  return (
    <div className="flyout" data-testid="flyout">
      <div className="flyout-content">
        <span className="flyout-count">
          {count} {count === 1 ? 'item' : 'items'} selected
        </span>
        <div className="flyout-actions">
          <button className="btn flyout-btn secondary" onClick={unselectAll}>
            Unselect all
          </button>
          <button className="btn flyout-btn primary" onClick={handleDownload}>
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

export default Flyout;
