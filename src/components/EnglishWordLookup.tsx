import React from 'react';
import { EnglishDictionary } from './EnglishDictionary';

interface EnglishWordLookupProps {
  onBack: () => void;
}

export const EnglishWordLookup: React.FC<EnglishWordLookupProps> = ({ onBack }) => {
  return <EnglishDictionary onBack={onBack} />;
};

export default EnglishWordLookup;
