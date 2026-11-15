import React from 'react';

import type { Dictionary } from '../../lib/dictionaries';

// All timeline text lives in lib/dictionaries (da.ts / en.ts).
export function Timeline({ dict }: { dict: Dictionary }) {
  const timelineData = [dict.timeline.experience, dict.timeline.education];

  return (
    <section className="mb-8">
      <div className="space-y-12">
        {timelineData.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h2 className="font-semibold text-2xl mb-6 tracking-tighter">{section.title}</h2>
            <div className="space-y-8">
              {section.items.map((item, itemIndex) => (
                <div key={itemIndex} className="relative pl-6 border-l border-neutral-800">
                  <div className="absolute w-3 h-3 bg-neutral-800 rounded-full -left-[6.5px] top-2" />
                  <div className="space-y-2">
                    <div className="flex items-start justify-between gap-x-2">
                      <h3 className="font-medium">
                        {item.title}
                        {item.company && (
                          <span className="text-neutral-400">
                            {" "}
                            · {item.company}
                            {item.location && `, ${item.location}`}
                          </span>
                        )}
                      </h3>
                      <span className="text-neutral-400 text-sm whitespace-nowrap">
                        {item.period}
                      </span>
                    </div>
                    <ul className="list-disc list-inside text-neutral-400 text-sm space-y-1">
                      {item.description.map((desc, descIndex) => (
                        <li key={descIndex}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}