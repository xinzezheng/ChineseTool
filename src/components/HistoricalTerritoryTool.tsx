import React from 'react';
import { HistoricalTerritoryModal } from './HistoricalTerritoryModal';

interface HistoricalTerritoryToolProps {
  onBack: () => void;
  deviceMode?: 'mobile' | 'desktop';
}

export const HistoricalTerritoryTool: React.FC<HistoricalTerritoryToolProps> = ({
  onBack,
}) => {
  return (
    <HistoricalTerritoryModal
      isOpen={true}
      onClose={onBack}
    />
  );
};

export default HistoricalTerritoryTool;
