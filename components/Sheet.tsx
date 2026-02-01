import React from 'react';
import { LabelData, LabelStyle } from '../types';
import Label from './Label';

interface SheetProps {
  labels: LabelData[];
  style: LabelStyle;
  eventDate: string;
  eventTitle: string;
  globalFont?: string;
}

const Sheet: React.FC<SheetProps> = ({ labels, style, eventDate, eventTitle, globalFont }) => {
  return (
    <div className="print-sheet canvas-sheet grid grid-cols-3 grid-rows-5 p-[0.2in] gap-0 border-none">
      {labels.slice(0, 15).map((label, idx) => (
        <Label 
          key={`${label.id}-${idx}`} 
          data={label} 
          style={style} 
          eventDate={eventDate}
          eventTitle={eventTitle}
          globalFont={globalFont}
        />
      ))}
    </div>
  );
};

export default Sheet;