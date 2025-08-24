import React from 'react';
import { courseSteps } from '../data/courseSteps';

export function CourseStepsSection() {
  return (
    <section className="items-center bg-stone-950 box-border flex flex-col justify-center py-10 md:py-20">
      <div className="box-border px-4 md:px-10">
        <div className="box-border max-w-[1200px] w-full mx-auto">
          <div className="items-center box-border flex flex-col justify-center">
            <div className="items-center box-border gap-x-4 flex flex-col justify-start gap-y-4 w-full mb-8">
              <div className="bg-slate-900 box-border hidden border mb-1 px-[30px] py-2.5 rounded-[30px] border-solid border-white/20">
                <p className="text-white text-base box-border tracking-[2px] leading-[26px] max-w-full text-center w-full md:max-w-[650px] md:w-auto">500+ Success stories to date</p>
              </div>
              <h1 className="text-white text-2xl font-bold box-border leading-6 text-center w-full font-sf_pro_display md:text-[52px] md:leading-[52px]">The exact 6 steps you need to take to make viral content that just works</h1>
              <p className="text-zinc-100 text-sm box-border leading-[18.62px] max-w-none text-center w-full mb-4 font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:max-w-[650px] md:mb-0">Inside the playbook you will get 6 videos where I break down each step for you to master short-form content and build a reliable system that helps you get views</p>
            </div>
          </div>
          <div className="items-center box-border gap-x-6 flex justify-center gap-y-6 mt-0 md:mt-8">
            <div className="box-border gap-x-[150px] flex flex-col gap-y-[150px] w-full mt-[120px] mb-14 rounded-[15px] md:gap-x-10 md:gap-y-10 md:w-[900px] md:mt-0">
              {courseSteps.map((step, index) => (
                <div key={index} className="bg-[linear-gradient(168deg,rgba(241,241,241,0.26),rgb(14,15,18))] shadow-[rgba(255,255,255,0.15)_0px_2px_15px_0px] box-border p-0.5 rounded-[15px]">
                  <div className="relative items-center bg-[linear-gradient(rgb(12,12,13),rgb(8,9,11))] box-border gap-x-14 flex justify-between min-h-[316px] gap-y-14 pt-16 pb-8 px-6 rounded-[15px] md:gap-x-16 md:gap-y-16 md:pl-16 md:pr-0 md:py-12">
                    <div className="items-center box-border gap-x-3 flex flex-col justify-between gap-y-3 w-full pt-8 md:[align-items:normal] md:gap-x-5 md:justify-normal md:gap-y-5 md:w-[45%] md:pt-0">
                      <h3 className="text-white text-xl font-bold box-border leading-[22px] text-center font-sf_pro_display md:text-[32px] md:leading-8 md:text-start">{step.title}</h3>
                      <div className="absolute items-center box-border flex justify-center top-[-120px] w-full bottom-auto inset-x-[0%] md:hidden md:right-[-86px] md:w-auto md:left-auto md:inset-y-[0%]">
                        <img sizes="(max-width: 1344px) 100vw, 1344px" alt="" src={step.mobileImage} className="box-border block h-[200px] max-w-full min-h-[auto] min-w-[auto] object-contain w-[90%] md:inline-block md:h-[250px] md:min-h-0 md:min-w-0 md:w-auto" />
                      </div>
                      <p className="text-zinc-100 text-base box-border leading-[26px] max-w-full text-left w-full font-sf_pro_display md:max-w-[650px] md:w-auto">{step.description}</p>
                    </div>
                    <div className="absolute items-center box-border hidden justify-center top-[-120px] bottom-auto inset-x-[0%] md:flex md:right-[-86px] md:left-auto md:inset-y-[0%]">
                      <img sizes="(max-width: 1344px) 100vw, 1344px" alt="" src={step.desktopImage} className="box-border h-[200px] max-w-full min-h-0 min-w-0 object-contain w-[90%] md:h-[250px] md:min-h-[auto] md:min-w-[auto] md:w-auto" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
