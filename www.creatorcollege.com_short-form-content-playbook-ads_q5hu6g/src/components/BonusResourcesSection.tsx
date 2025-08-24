import React from 'react';
import { bonusResources } from '../data/bonusResources';

export function BonusResourcesSection() {
  return (
    <section className="items-center bg-stone-950 box-border flex flex-col justify-center pb-10 md:pb-20">
      <div className="box-border px-4 md:px-10">
        <div className="box-border max-w-screen-xl w-full mx-auto">
          <div className="items-center box-border flex flex-col justify-center">
            <div className="items-center box-border gap-x-4 flex flex-col justify-start gap-y-4 w-full mb-8">
              <div className="bg-slate-900 box-border hidden border mb-1 px-[30px] py-2.5 rounded-[30px] border-solid border-white/20">
                <p className="text-white text-base box-border tracking-[2px] leading-[26px] max-w-full text-center w-full md:max-w-[650px] md:w-auto">500+ Success stories to date</p>
              </div>
              <h1 className="text-white text-2xl font-bold box-border leading-6 text-center w-full font-sf_pro_display md:text-[52px] md:leading-[52px]">FREE BONUS RESOURCES</h1>
              <p className="text-zinc-100 text-sm box-border leading-[18.62px] max-w-none text-center w-full mb-4 font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:max-w-[650px] md:mb-0">To make it even easier, you'll also get bonus resources to help you go viral, including 100 hooks and content ideas, your own Content Calendar, and Jun's personal scripting framework.</p>
            </div>
          </div>
          <div className="items-center box-border gap-x-6 flex flex-col justify-center gap-y-6 mt-0 md:mt-8">
            <div className="box-border gap-x-7 grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-7 md:grid-cols-[1fr_1fr_1fr]">
              {bonusResources.slice(0, 3).map((resource, index) => (
                <div key={index} className="items-center box-border gap-x-4 flex flex-col justify-between gap-y-4 md:[align-items:normal] md:justify-normal">
                  <h1 className="text-white text-xl font-bold box-border leading-5 text-center w-full font-sf_pro_display md:text-[27px] md:leading-[27px]">{resource.title}</h1>
                  <img src={resource.image} sizes={resource.sizes} alt="" className={resource.className} />
                </div>
              ))}
            </div>
            <div className="box-border gap-x-7 grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] gap-y-7 md:grid-cols-[1fr_1fr_1fr_1fr]">
              {bonusResources.slice(3).map((resource, index) => (
                <div key={index + 3} className="items-center box-border gap-x-4 flex flex-col justify-between gap-y-4 md:[align-items:normal] md:justify-normal">
                  <h1 className="text-white text-xl font-bold box-border leading-5 text-center w-full font-sf_pro_display md:text-[27px] md:leading-[27px]">{resource.title}</h1>
                  <img src={resource.image} sizes={resource.sizes} alt="" className={resource.className} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
