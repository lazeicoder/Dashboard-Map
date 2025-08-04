'use client';

import { useMemo, useState } from 'react';
import { Range, getTrackBackground } from 'react-range';
import { addHours, format, subHours } from 'date-fns';

const TOTAL_HOURS = 30 * 24; // 720 hours
const STEP = 1;
const MIN = 0;
const MAX = TOTAL_HOURS;

const TimelineSlider = () => {
  const now = new Date();
  const startTime = subHours(now, TOTAL_HOURS / 2);

  const [values, setValues] = useState<[number, number]>([240, 480]); // Range within 30 days

  const [fromLabel, toLabel] = useMemo(() => {
    return [
      format(addHours(startTime, values[0]), 'MMM d, hh a'),
      format(addHours(startTime, values[1]), 'MMM d, hh a'),
    ];
  }, [values]);

  return (
    <div className="w-full px-6 py-4 bg-background border-t">
      <div className="flex justify-between text-sm text-muted-foreground mb-1">
        <span className="font-medium">Timeline</span>
        <span className="text-xs text-muted-foreground">
          {fromLabel} — {toLabel}
        </span>
      </div>

      {/* Slider */}
      <div className="relative h-8 flex items-center">
        <Range
          values={values}
          step={STEP}
          min={MIN}
          max={MAX}
          onChange={(vals) => setValues(vals as [number, number])}
          renderTrack={({ props, children }) => (
            <div
              {...props}
              className="w-full h-2 rounded bg-muted relative"
              style={{
                background: getTrackBackground({
                  values,
                  colors: ['#ccc', '#0ea5e9', '#ccc'],
                  min: MIN,
                  max: MAX,
                }),
              }}
            >
              {children}
            </div>
          )}
          renderThumb={({ props, index }) => (
            <div
              {...props}
              className="h-4 w-4 rounded-full bg-primary border-2 border-white shadow-md -top-1 relative flex items-center justify-center"
            >
              <div className="absolute top-6 text-xs text-foreground whitespace-nowrap font-medium">
                {format(addHours(startTime, values[index]), 'MMM d, hh a')}
              </div>
            </div>
          )}

        />
      </div>

      {/* Timeline scale (ticks) */}
      <div className="flex justify-between text-xs text-muted-foreground mt-2">
        {Array.from({ length: 7 }).map((_, i) => {
          const hourOffset = (TOTAL_HOURS / 6) * i;
          const label = format(addHours(startTime, hourOffset), 'MMM d');
          return <span key={i}>{label}</span>;
        })}
      </div>
    </div>
  );
};

export default TimelineSlider;
