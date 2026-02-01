import React from 'react';
import { LabelData, LabelStyle } from '../types';

interface LabelProps {
  data: LabelData;
  style: LabelStyle;
  eventDate: string;
  eventTitle: string;
  globalFont?: string;
}

const Label: React.FC<LabelProps> = ({ data, style, eventDate, eventTitle, globalFont }) => {
  const pathId = `arc-${Math.random().toString(36).substr(2, 9)}`;
  const fontToUse = globalFont || style.fontFamily;
  const accentFontToUse = globalFont || style.accentFont;

  // With 15 labels on 12x18:
  // Width: 12/3 = 4in per sticker slot
  // Height: 18/5 = 3.6in per sticker slot
  return (
    <div className="flex items-center justify-center p-0 m-0 overflow-hidden" style={{ width: '3.9in', height: '3.5in' }}>
      <div className="relative w-[3.4in] h-[3.4in] flex items-center justify-center">
        <svg viewBox="0 0 500 500" className="w-full h-full drop-shadow-sm">
          <defs>
            {/* Top Arc Path */}
            <path id={pathId} d="M 70, 220 A 180, 180 0 0, 1 430, 220" fill="transparent" />
          </defs>

          {/* MAIN ROYAL BORDER */}
          <circle cx="250" cy="250" r="246" fill="none" stroke={style.borderColor} strokeWidth="3" />

          {/* Header Text (Arc) */}
          <text 
            style={{ 
              fontSize: '44px', 
              fontWeight: '900', 
              fontFamily: fontToUse, 
              fill: style.primaryColor,
              letterSpacing: '4px',
              textTransform: 'uppercase'
            }}
          >
            <textPath xlinkHref={`#${pathId}`} startOffset="50%" textAnchor="middle">
              {eventTitle}
            </textPath>
          </text>

          <g transform="translate(250, 250)">
            {/* Date */}
            <text
              y="-100"
              textAnchor="middle"
              style={{ 
                fontSize: '38px', 
                fontWeight: '900', 
                fill: style.secondaryColor, 
                fontFamily: fontToUse,
                letterSpacing: '2px'
              }}
            >
              {eventDate}
            </text>

            {/* Names */}
            {data.isSingleName ? (
              <text
                y="50"
                textAnchor="middle"
                style={{ 
                  fontSize: '95px', 
                  fontWeight: '900', 
                  fill: style.primaryColor, 
                  fontFamily: fontToUse, 
                  textTransform: 'uppercase',
                  letterSpacing: '-2px'
                }}
              >
                {data.name1}
              </text>
            ) : (
              <>
                <text
                  y="-10"
                  textAnchor="middle"
                  style={{ 
                    fontSize: '84px', 
                    fontWeight: '900', 
                    fill: style.primaryColor, 
                    fontFamily: fontToUse, 
                    textTransform: 'uppercase',
                    letterSpacing: '-3px'
                  }}
                >
                  {data.name1}
                </text>

                {/* "Weds" */}
                <text
                  y="55"
                  textAnchor="middle"
                  style={{ 
                    fontSize: '54px', 
                    fontWeight: 'bold',
                    fill: style.secondaryColor, 
                    fontFamily: accentFontToUse 
                  }}
                >
                  Weds
                </text>
                
                <text
                  y="125"
                  textAnchor="middle"
                  style={{ 
                    fontSize: '84px', 
                    fontWeight: '900', 
                    fill: style.primaryColor, 
                    fontFamily: fontToUse, 
                    textTransform: 'uppercase',
                    letterSpacing: '-3px'
                  }}
                >
                  {data.name2}
                </text>
              </>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
};

export default Label;