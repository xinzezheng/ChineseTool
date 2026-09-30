import React from 'react';
import { HistoricalSystemModal } from './HistoricalSystemModal';

interface HistoricalSystemToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export const HistoricalSystemTool: React.FC<HistoricalSystemToolProps> = ({
  onBack,
}) => {
  return (
    <HistoricalSystemModal
      isOpen={true}
      onClose={onBack}
    />
  );
};

export default HistoricalSystemTool;
