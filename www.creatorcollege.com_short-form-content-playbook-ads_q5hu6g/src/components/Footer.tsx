import React from 'react';
import { footerLinks, socialLinks } from '../data/footerData';

export function Footer() {
  return (
    <section className="relative text-white bg-stone-950 border-b-slate-200 box-border mt-auto px-[15px] py-10 border-t-white border-x-white border-b md:px-0">
      <div className="box-border px-4 md:px-10">
        <div className="box-border max-w-[1200px] w-full mx-auto">
          <div className="items-center box-border gap-x-10 flex flex-col justify-between gap-y-10 mx-auto pb-0 md:items-start md:gap-x-[normal] md:flex-row md:gap-y-[normal] md:pb-12">
            <div className="items-center box-border flex flex-col justify-start md:items-start">
              <div className="box-border">
                <img src="https://c.animaapp.com/meq52517QLvIgC/assets/67c190cce38482da73697d3d_CC_Logo_V1-White.svg" alt="" className="box-border inline-block h-8 max-w-full md:h-[45px]" />
              </div>
              <div className="box-border gap-x-6 hidden gap-y-6 mt-10">
                {socialLinks.map((link, index) => (
                  <a key={index} href={link.href} className="text-blue-700 box-border inline-block max-w-full underline">
                    <img src={link.image} alt="" className="box-border inline-block h-[22px] max-w-full" />
                  </a>
                ))}
              </div>
            </div>
            <div className="items-center box-border gap-x-5 flex flex-col justify-start gap-y-5 md:items-start">
              {footerLinks.slice(0, 3).map((link, index) => (
                <a key={index} href={link.href} className="text-base box-border block leading-4 font-sf_pro_display">{link.text}</a>
              ))}
            </div>
            <div className="items-center box-border gap-x-5 flex flex-col justify-start gap-y-5 md:items-start">
              {footerLinks.slice(3).map((link, index) => (
                <a key={index + 3} href={link.href} className="text-base box-border block leading-4 font-sf_pro_display">{link.text}</a>
              ))}
            </div>
            <a href="https://app.creatorcollege.com/" className="text-stone-950 text-base font-medium bg-white shadow-[rgba(124,196,243,0.47)_0px_0px_24px_-10px] box-border block text-center uppercase px-[60px] py-4 rounded-2xl font-sf_pro_display md:text-start md:py-5">SIGN IN</a>
          </div>
          <div className="items-center box-border flex justify-center pt-[30px] md:pt-0">
            <a href="https://genflow.com/" className="text-blue-700 box-border block max-w-full underline">
              <img src="https://c.animaapp.com/meq52517QLvIgC/assets/67c97c6ff80bbdfe003cf61a_65673bd7b111edb83d7d5c2f_powered.png" alt="" className="box-border inline-block h-[45px] max-w-full" />
            </a>
          </div>
        </div>
      </div>
      <div className="box-border hidden py-12 border-t-white/10 border-b-white border-x-white border-t">
        <div className="box-border px-4 md:px-10">
          <div className="box-border max-w-[1248px] w-full mx-auto">
            <div className="items-center box-border flex flex-col justify-between py-6 md:items-start md:flex-row md:py-12">
              <div className="text-[11px] box-border leading-4 text-center w-fit">
                <span className="text-white/70 box-border">© 2024, </span>
                Jun Yuh
              </div>
              <div className="box-border flex">
                <div className="box-border h-6 w-[38px] before:accent-auto before:text-white before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-white after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
                  <img src="https://c.animaapp.com/meq52517QLvIgC/assets/icon-4.svg" alt="Icon" className="box-border h-6 w-[38px]" />
                </div>
                <div className="box-border before:accent-auto before:text-white before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-white after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
                  <img src="https://c.animaapp.com/meq52517QLvIgC/assets/icon-5.svg" alt="Icon" className="box-border h-6 w-[38px]" />
                </div>
                <div className="box-border before:accent-auto before:text-white before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-white after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
                  <img src="https://c.animaapp.com/meq52517QLvIgC/assets/icon-4.svg" alt="Icon" className="box-border h-6 w-[38px]" />
                </div>
                <div className="box-border before:accent-auto before:text-white before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-white after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
                  <img src="https://c.animaapp.com/meq52517QLvIgC/assets/icon-4.svg" alt="Icon" className="box-border h-6 w-[38px]" />
                </div>
                <div className="box-border before:accent-auto before:text-white before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-white after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
                  <img src="https://c.animaapp.com/meq52517QLvIgC/assets/icon-4.svg" alt="Icon" className="box-border h-6 w-[38px]" />
                </div>
                <div className="box-border before:accent-auto before:text-white before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-white after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
                  <img src="https://c.animaapp.com/meq52517QLvIgC/assets/icon-4.svg" alt="Icon" className="box-border h-6 w-[38px]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
