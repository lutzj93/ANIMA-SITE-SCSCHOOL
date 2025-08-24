import React from 'react';
import { problemSectionData } from '../data/problemSection';

export function ProblemSection() {
  return (
    <section className="items-center bg-stone-300/40 box-border flex flex-col justify-center py-10 rounded-t-[40px] md:py-20">
      <div className="box-border px-4 md:px-10">
        <div className="items-center box-border flex flex-col justify-center max-w-[1200px] w-full mx-auto">
          <div className="items-center box-border flex flex-col justify-center">
            <div className="items-center box-border gap-x-4 flex flex-col justify-start max-w-[960px] gap-y-4 w-full mb-8">
              <h1 className="text-stone-700 text-2xl font-bold box-border leading-6 text-center w-full font-sf_pro_display md:text-[52px] md:leading-[52px]">{problemSectionData.mainTitle}</h1>
              <p className="text-stone-700 text-sm box-border leading-[18.62px] max-w-none text-center w-full mb-4 font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:max-w-[650px] md:mb-0">{problemSectionData.mainDescription}</p>
            </div>
            <div className="items-center box-border gap-x-8 flex flex-col justify-between gap-y-8 w-full md:w-auto">
              <h1 className="text-stone-700 text-2xl font-bold box-border leading-6 text-center w-full font-sf_pro_display md:text-4xl md:leading-9">{problemSectionData.secondaryTitle}</h1>
              <div className="box-border gap-x-4 grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-4">
                {problemSectionData.problems.map((problem, index) => (
                  <div key={index} className="items-start bg-white shadow-[rgba(0,0,0,0.2)_0px_2px_5px_0px] box-border gap-x-4 flex flex-col justify-start gap-y-4 p-4 rounded-2xl md:p-12">
                    <h1 className="text-stone-700 text-[22px] font-bold box-border leading-[22px] text-left w-full font-sf_pro_display">
                      <strong className="box-border">{problem.title}</strong>
                    </h1>
                    <p className="text-stone-700 text-sm box-border leading-[18.62px] max-w-none text-left w-full font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:max-w-[650px]">{problem.description}</p>
                  </div>
                ))}
              </div>
              <div className="items-center bg-white shadow-[rgba(0,0,0,0.2)_6px_6px_9px_0px] box-border gap-x-4 flex flex-col justify-between gap-y-4 w-full p-4 rounded-2xl md:items-start md:flex-row md:w-[700px] md:p-8">
                <div className="box-border gap-x-4 flex flex-col gap-y-4">
                  <h1 className="text-stone-700 text-[22px] font-bold box-border leading-[22px] text-center w-full font-sf_pro_display md:text-[28px] md:leading-7">{problemSectionData.cta.title}</h1>
                  <p className="text-stone-700 text-sm box-border leading-[18.62px] text-center w-full overflow-hidden mb-4 px-2.5 font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:mb-0">{problemSectionData.cta.subtitle}</p>
                </div>
                <a href="#price" className="text-white text-base font-medium bg-stone-950 box-border block text-center uppercase w-full px-6 py-4 rounded-2xl font-sf_pro_display md:w-80 md:py-5">{problemSectionData.cta.buttonText}</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
