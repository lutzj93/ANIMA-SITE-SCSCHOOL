import React from 'react';
import { pricingFeatures, paymentLogos, securityFeatures } from '../data/pricingData';

export function PricingSection() {
  return (
    <section className="bg-stone-300/40 box-border py-16 rounded-[40px] md:py-20">
      <div className="box-border px-4 md:px-10">
        <div className="box-border max-w-[1200px] w-full mx-auto">
          <div className="items-center box-border flex flex-col justify-center">
            <div className="items-center box-border gap-x-4 flex flex-col justify-start max-w-[800px] gap-y-4 w-full mb-8">
              <div className="bg-slate-900 box-border hidden border mb-1 px-[30px] py-2.5 rounded-[30px] border-solid border-white/20">
                <p className="text-white text-base box-border tracking-[2px] leading-[26px] max-w-full text-center w-full md:max-w-[650px] md:w-auto">500+ Success stories to date</p>
              </div>
              <h1 className="text-stone-700 text-2xl font-bold box-border leading-6 text-center w-full font-sf_pro_display md:text-[52px] md:leading-[52px]">Time to start getting the views you deserve</h1>
              <p className="text-stone-700 text-sm box-border leading-[18.62px] max-w-[700px] text-center w-full mb-4 font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:mb-0">If you've seen Creator College before, we've taken some of the best lessons from our live lessons & classes to build out our most affordable option yet.<br className="text-sm box-border leading-[18.62px] md:text-[17px] md:leading-[22.61px]" /><br className="text-sm box-border leading-[18.62px] md:text-[17px] md:leading-[22.61px]" />
A trusted system you can start to implement today to get real results</p>
            </div>
            <div className="items-center box-border gap-x-16 flex flex-col justify-center gap-y-16 w-full">
              <div className="box-border w-full md:w-[600px]">
                <div className="relative items-start box-border hidden justify-center">
                  <div className="bg-[linear-gradient(rgb(253,74,1),rgb(0,0,0))] box-border p-0.5 rounded-t-[15px]">
                    <div className="items-center bg-neutral-950 box-border gap-x-1 flex flex-col h-[50px] justify-start gap-y-1 w-[150px] pt-4 px-10 rounded-t-[15px] md:h-[90px] md:w-[200px]"></div>
                  </div>
                </div>
                <div className="box-border h-full p-0.5 rounded-[15px]">
                  <div className="relative items-center bg-stone-950 shadow-[rgba(0,0,0,0.1)_0px_4px_20px_0px] box-border gap-x-2 flex flex-col h-full justify-start z-[1] pt-4 pb-10 px-6 rounded-[15px] md:pt-10 md:px-[50px]">
                    <div className="items-center box-border flex flex-col justify-start">
                      <div className="items-center box-border gap-x-4 flex flex-col justify-start gap-y-4 mb-6">
                        <h2 className="text-white text-[19px] font-bold box-border leading-[19px] text-center font-sf_pro_display md:text-[28px] md:leading-7">Short-Form Content Playbook</h2>
                        <h2 className="text-stone-300 text-2xl font-bold box-border hidden leading-6 text-center line-through md:text-[28px] md:leading-7">$399</h2>
                        <h2 className="text-stone-300 text-2xl font-bold box-border leading-6 text-center line-through font-sf_pro_display md:text-[40px] md:leading-10">$199</h2>
                        <h2 className="text-white text-[40px] font-bold box-border leading-10 text-center font-sf_pro_display md:text-[64px] md:leading-[64px]">USD $99</h2>
                      </div>
                    </div>
                    <div className="box-border gap-x-2 flex flex-col gap-y-2 pt-8">
                      {pricingFeatures.map((feature, index) => (
                        <div key={index} className="relative items-center box-border gap-x-2 grid auto-cols-[1fr] grid-cols-[24px_1fr] grid-rows-[auto] gap-y-4 z-[1] mb-2.5">
                          <div className="text-white box-border h-5 w-[30px] md:h-auto md:w-5 before:accent-auto before:text-white before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-white after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
                            <img src="https://c.animaapp.com/meq52517QLvIgC/assets/icon-1.svg" alt="Icon" className="box-border h-full w-full" />
                          </div>
                          <p className="text-white text-base box-border leading-[26px] text-left w-full font-sf_pro_display md:w-auto">{feature}</p>
                        </div>
                      ))}
                    </div>
                    <div className="items-center box-border flex flex-col justify-center w-full">
                      <a href="#" className="text-stone-950 text-base font-semibold bg-white box-border hidden text-center uppercase w-full border mt-5 mb-3 px-[60px] py-5 rounded-[15px] border-solid font-sf_pro_display">Pay in 2 monthly INSTALLMENTS of $2,500</a>
                      <p className="text-white text-base box-border hidden leading-[26px] text-center w-full font-sf_pro_display md:w-auto"><strong className="font-bold box-border">OR</strong></p>
                      <a className="text-stone-950 text-base font-semibold bg-stone-300 box-border block text-center uppercase w-full mt-5 mb-3 px-[60px] py-5 rounded-[15px] font-sf_pro_display">BUY NOW!</a>
                      <p className="text-white/80 text-base box-border hidden leading-[26px] text-center w-full md:w-auto"><em className="italic box-border">Lorem ipsum dolor sit amet, consectetur</em><br className="box-border" /></p>
                    </div>
                    <div className="items-center self-center box-border gap-x-2 hidden auto-cols-[1fr] grid-cols-[1fr_1fr_1fr_0.75fr] grid-rows-[auto] justify-between justify-items-center gap-y-2 mt-3.5">
                      {paymentLogos.map((logo, index) => (
                        <img key={index} alt={logo.alt} src={logo.src} className={logo.className} />
                      ))}
                    </div>
                    <div className="items-stretch box-border gap-x-0 flex flex-col justify-between gap-y-0 mt-6 md:[align-items:normal] md:gap-x-20 md:flex-row md:justify-normal md:gap-y-20">
                      {securityFeatures.map((feature, index) => (
                        <div key={index} className="box-border gap-x-2 flex gap-y-2">
                          <div className={feature.iconClass}>
                            <img src={feature.icon} alt="Icon" className="box-border h-full w-full" />
                          </div>
                          <div className="items-center box-border gap-x-1 flex flex-col justify-center gap-y-1">
                            <p className="text-white/80 text-[11px] font-medium box-border leading-[14px] text-left w-full font-sf_pro_display md:text-[13px] md:w-auto">{feature.title}</p>
                            <p className="text-white/70 text-[10px] box-border leading-[13px] text-left w-full font-sf_pro_display md:text-xs md:w-auto">{feature.subtitle}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
