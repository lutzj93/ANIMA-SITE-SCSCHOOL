import React from 'react';
import { playbookFeatures } from '../data/playbookFeatures';

export function PlaybookSection() {
  return (
    <section className="items-center bg-zinc-100 box-border flex flex-col justify-center py-[60px] md:py-20">
      <div className="box-border px-4 md:px-10">
        <div className="items-center box-border flex flex-col justify-center max-w-[1200px] w-full mx-auto">
          <div className="items-center box-border flex flex-col justify-center">
            <div className="items-center box-border gap-x-4 flex flex-col justify-start max-w-[1000px] gap-y-4 w-full mb-8">
              <div className="bg-slate-900 box-border hidden border mb-1 px-[30px] py-2.5 rounded-[30px] border-solid border-white/20">
                <p className="text-white text-base box-border tracking-[2px] leading-[26px] max-w-full text-center w-full md:max-w-[650px] md:w-auto">500+ Success stories to date</p>
              </div>
              <div className="box-border before:accent-auto before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
                <button className="text-white text-sm font-medium bg-stone-950 text-center mb-1 px-[30px] py-2 rounded-2xl font-sf_pro_display md:text-[17px]">The exact content system that delivers millions of views a month for me personally</button>
              </div>
              <h1 className="text-stone-700 text-2xl font-bold box-border leading-6 text-center w-full font-sf_pro_display md:text-[52px] md:leading-[52px]">Short-Form Content Playbook</h1>
              <div className="items-center box-border gap-x-4 flex flex-col justify-start gap-y-4">
                <p className="text-stone-700 text-sm box-border leading-[18.62px] max-w-none text-center w-full mb-4 font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:max-w-[650px] md:mb-0">
                  <strong className="text-sm font-bold box-border leading-[18.62px] md:text-[17px] md:leading-[22.61px]">The Short-Form Content Playbook is your complete guide to mastering viral short-form video.</strong><br className="text-sm box-border leading-[18.62px] md:text-[17px] md:leading-[22.61px]" />
                  Inside, you'll find step-by-step systems for scripting, filming, editing, and posting content that grabs attention and drives massive reach on Reels, TikTok, and Shorts. Whether you're a beginner or already posting, it gives you the clarity, structure, and creative edge to consistently create standout content and grow faster than ever.<br className="text-sm box-border leading-[18.62px] md:text-[17px] md:leading-[22.61px]" />
                </p>
                <div className="items-start box-border gap-x-4 grid auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] justify-items-start max-w-[500px] gap-y-4 md:justify-items-center">
                  <ul role="list" className="text-zinc-100 box-border gap-x-4 flex flex-col list-none gap-y-4 my-0 pl-0 md:mt-2 md:mb-2.5">
                    {playbookFeatures.map((feature, index) => (
                      <li key={index} className="box-border text-left">
                        <p className="text-stone-700 text-sm box-border leading-[18.62px] max-w-none w-full font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:max-w-[650px]">
                          <span className="text-sm box-border leading-[18.62px] text-center md:text-[17px] md:leading-[22.61px]">{feature}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="items-center box-border gap-x-10 flex flex-col auto-cols-[1fr] grid-cols-[1fr] grid-rows-[auto] justify-center justify-items-center max-w-none gap-y-10 md:flex-row md:max-w-[1000px]">
              <img src="https://c.animaapp.com/meq52517QLvIgC/assets/68666891cc375382a7ca061a_CREATOR-COLLEGE-COURSE-CARDS---SHORT-FORM-1_(1).png" alt="" className="box-border max-w-full w-full md:w-72" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
