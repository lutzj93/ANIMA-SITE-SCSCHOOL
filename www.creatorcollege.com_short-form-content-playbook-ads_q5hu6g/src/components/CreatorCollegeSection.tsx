import React, { useState } from 'react';
import { TabContent } from './TabContent';
import { tabData } from '../data/tabData';

export function CreatorCollegeSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section className="items-center bg-stone-950 box-border hidden flex-col justify-center py-10 md:py-20">
      <div className="box-border px-4 md:px-10">
        <div className="items-center box-border flex flex-col justify-center max-w-[1200px] w-full mx-auto">
          <div className="items-center box-border flex flex-col justify-center">
            <div className="items-center box-border gap-x-4 flex flex-col justify-start max-w-[800px] gap-y-4 w-full mb-8">
              <div className="bg-slate-900 box-border hidden border mb-1 px-[30px] py-2.5 rounded-[30px] border-solid border-white/20">
                <p className="text-white text-base box-border tracking-[2px] leading-[26px] max-w-full text-center w-full md:max-w-[650px] md:w-auto">500+ Success stories to date</p>
              </div>
              <h1 className="text-white text-2xl font-bold box-border leading-6 text-center w-full font-sf_pro_display md:text-[52px] md:leading-[52px]">What's inside Creator College?</h1>
              <p className="text-zinc-100 text-sm box-border leading-[18.62px] max-w-none text-left w-full mb-4 font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:max-w-[650px] md:mb-0">11 Courses, 300+ Videos, 50+ Resources all taught to you by Jun, Shan and the Genflow Creator Coaches</p>
            </div>
          </div>
          <div className="relative box-border w-full before:accent-auto before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
            <div role="tablist" className="relative items-center box-border gap-x-5 grid flex-col auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] justify-between justify-items-stretch gap-y-5 overflow-hidden md:gap-x-0 md:flex md:flex-row md:auto-cols-auto md:grid-cols-none md:grid-rows-none md:gap-y-0">
              {tabData.map((tab, index) => (
                <a 
                  key={index}
                  href={`#w-tabs-0-data-w-pane-${index}`} 
                  role="tab" 
                  className={index === activeTab ? "relative text-stone-950 text-base font-bold items-center bg-white box-border gap-x-4 flex justify-center max-w-full gap-y-4 text-left align-top w-auto z-[5] border px-2 py-[15px] rounded-2xl border-solid border-white md:w-[209px] md:pb-[18px] md:px-6" : "relative text-white/70 text-base items-center bg-stone-950 box-border gap-x-4 flex justify-center max-w-full gap-y-4 text-left align-top w-auto border px-2 py-[15px] rounded-2xl border-solid border-white/20 md:w-[209px] md:pb-[18px] md:px-6 md:border-white/30"}
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab(index);
                  }}
                >
                  <div className="relative text-[15px] box-border leading-4 text-center w-full z-[5] font-sf_pro_display md:text-base md:w-auto">{tab.title}</div>
                </a>
              ))}
            </div>
            <div className="relative box-border overflow-hidden mt-12">
              {tabData.map((tab, index) => (
                <TabContent 
                  key={index}
                  isActive={activeTab === index}
                  content={tab.content}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
