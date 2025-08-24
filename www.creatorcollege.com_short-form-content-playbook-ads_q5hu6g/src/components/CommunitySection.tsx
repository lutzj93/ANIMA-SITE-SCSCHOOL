import React from 'react';
import { communityFeatures } from '../data/communityFeatures';

export function CommunitySection() {
  return (
    <section className="box-border py-16 md:py-20">
      <div className="box-border px-4 md:px-10">
        <div className="box-border max-w-[1200px] w-full mx-auto">
          <div className="items-center box-border gap-x-4 grid flex-col auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto_auto] justify-center gap-y-4 md:grid-cols-[1fr_1fr]">
            <div className="items-stretch self-stretch box-border flex basis-[0%] flex-col grow justify-start text-center left-[0%] inset-y-[0%] md:items-start md:self-auto">
              <div className="items-start box-border gap-x-4 flex flex-col justify-start gap-y-4 w-full mb-8">
                <h1 className="text-stone-700 text-2xl font-bold box-border leading-6 text-left w-full font-sf_pro_display md:text-[52px] md:leading-[52px]">Also access the Creator College community on Discord</h1>
                <p className="text-stone-700 text-sm box-border leading-[18.62px] text-left w-full font-sf_pro_display md:text-[17px] md:leading-[22.61px]">Meet other creators and grow together.</p>
              </div>
              <div className="box-border gap-x-4 flex flex-col auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto_auto] gap-y-3 w-full mb-5 md:w-[70%]">
                {communityFeatures.map((feature, index) => (
                  <div key={index} className="items-center bg-stone-100 box-border flex col-end-[span_1] col-start-[span_1] row-end-[span_1] row-start-[span_1] border border-stone-300 pl-2 pr-5 py-2 rounded-[15px] border-solid">
                    <img src={feature.icon} alt="" className="box-border invert-[1] h-9 max-w-full object-cover w-9 mr-4" />
                    <p className="text-stone-700 box-border block flex-col leading-[16.8px] text-left font-sf_pro_display md:flex">{feature.text}</p>
                  </div>
                ))}
              </div>
              <a href="#price" className="text-white text-base font-medium bg-stone-950 box-border block uppercase w-full px-[60px] py-4 rounded-2xl font-sf_pro_display md:w-80 md:py-5">START NOW</a>
            </div>
            <img src="https://c.animaapp.com/meq52517QLvIgC/assets/686391ad7f2363a87c095104_Untitled_design_(1).png" sizes="(max-width: 1024px) 100vw, 1024px" alt="" className="box-border max-w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
