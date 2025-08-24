import React from 'react';
import { TabContentData } from '../data/tabData';

interface TabContentProps {
  isActive: boolean;
  content: TabContentData;
}

export function TabContent({ isActive, content }: TabContentProps) {
  if (!isActive) {
    return (
      <div role="tabpanel" className="relative box-border hidden">
        {/* Hidden tab content */}
      </div>
    );
  }

  return (
    <div role="tabpanel" className="relative box-border">
      <div className="relative box-border hidden w-full overflow-hidden md:flex">
        <div className="box-border w-full">
          <div className="box-border overflow-hidden">
            <div className="relative box-border z-0">
              <div className="items-center box-border gap-x-0 flex auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto_auto] h-full justify-between gap-y-0 md:auto-cols-auto md:grid-cols-none md:grid-rows-none">
                {content.carouselItems.map((item, index) => (
                  <div key={index} className="relative box-border shrink-0 list-none w-full mr-[7px] md:w-[calc(25%_-_5.25px)]">
                    <div className="box-border gap-x-2 flex flex-col gap-y-2">
                      <img src={item.image} alt="" className="box-border max-w-none object-cover align-bottom w-[250px] rounded-[25px] md:max-w-full md:w-full" />
                      <p className="text-zinc-100 box-border block flex-col leading-[16.8px] text-center font-sf_pro_display md:flex">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="items-center box-border gap-x-4 flex justify-end gap-y-4 pt-8">
            <div className="box-border z-[8] left-0 top-[520px] before:accent-auto before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
              <button aria-label="Go to last slide" className="bg-zinc-700 bg-[url('https://cdn.prod.website-files.com/67c0b62dc6e9f258268956ec/67c820a0ec70eb8481bbfe88_Vector%20%2840')] bg-no-repeat bg-size-[20%] text-center bg-center p-6 rounded-[15px]"></button>
            </div>
            <div className="box-border z-[4] right-5 top-[520px] before:accent-auto before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
              <button aria-label="Next slide" className="bg-zinc-700 bg-[url('https://cdn.prod.website-files.com/67c0b62dc6e9f258268956ec/67c820a0ec70eb8481bbfe88_Vector%20%2840')] bg-no-repeat bg-size-[20%] text-center bg-center p-6 rounded-[15px]"></button>
            </div>
          </div>
          <ul className="[align-items:normal] box-content block flex-nowrap justify-normal md:items-center md:aspect-auto md:box-border md:flex md:flex-wrap md:justify-center md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
            {[1, 2, 3, 4, 5].map((num) => (
              <li key={num} className="box-content list-item leading-[normal] list-disc text-left md:aspect-auto md:box-border md:block md:leading-[14px] md:list-none md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]">
                <button type="button" aria-label={`Go to slide ${num}`} className="text-center md:aspect-auto md:overscroll-x-auto md:overscroll-y-auto md:snap-align-none md:snap-normal md:snap-none md:decoration-auto md:underline-offset-auto md:[mask-position:0%] md:bg-left-top md:scroll-m-0 md:scroll-p-[auto]"></button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="relative items-center box-border gap-x-0 flex flex-col auto-cols-[1fr] grid-cols-[1fr_1fr_1fr_1fr_1fr] grid-rows-[auto] justify-center gap-y-0 w-full md:static md:hidden md:flex-row">
        {content.courseItems.map((course, index) => (
          <div key={index} className="items-start box-border gap-x-2.5 grid flex-row auto-cols-[1fr] grid-cols-[1.5fr_0.25fr_1.75fr] grid-rows-[auto] justify-start justify-items-center gap-y-0 w-full md:items-center md:gap-x-4 md:flex md:flex-col md:grid-cols-[1fr] md:grid-rows-[auto_auto] md:gap-y-4 md:w-[242px]">
            <div className="relative items-end box-border flex justify-center w-full md:w-[250px]">
              <img alt="" src={course.image} className="box-border h-full max-w-full object-contain object-[50%_0%] w-full rounded-[15px] md:h-auto md:w-9/12" />
            </div>
            <div className="items-center box-border flex flex-col h-full justify-between w-auto mt-8 mb-4 md:flex-row md:h-auto md:justify-center md:w-full">
              <div className="bg-white/40 box-border h-[10%] w-[3px] md:h-[3px] md:w-full"></div>
              <div className="items-center bg-white/80 box-border flex h-[19px] justify-center w-[19px] rounded-[500px] md:h-[30px] md:w-16">
                <div className="text-slate-900 text-base font-semibold box-border">{course.number}<br className="box-border" /></div>
              </div>
              <div className="bg-white/40 box-border h-full w-[3px] md:h-[3px] md:w-full"></div>
            </div>
            <div className={course.imageContainerClass}>
              <img src={course.primaryImage} alt="" className="box-border block h-full max-w-full object-cover md:inline-block md:h-auto md:object-fill" />
              <img src={course.secondaryImage} alt="" className="box-border hidden h-full max-w-full object-cover md:inline-block md:h-auto md:object-fill" />
            </div>
            <div className="box-border gap-x-2 flex flex-col h-fit gap-y-2 px-0 md:h-auto md:px-3">
              <h3 className="text-white text-lg font-bold box-border leading-[22.5px] text-center mt-6 mb-2.5 md:text-[22px] md:leading-[27.5px]">{course.title}</h3>
              <div className="text-stone-950 bg-white box-border border mb-1 py-2.5 rounded-[30px] border-solid border-white/20 md:text-zinc-800 md:bg-slate-900">
                <p className="text-stone-950 text-sm box-border leading-[18.62px] text-center w-full md:text-white md:text-[17px] md:leading-[22.61px]">{course.videoCount}</p>
              </div>
              <ul role="list" className="text-white box-border mb-2.5 pl-[19px] md:pl-6">
                <li className="box-border text-left">
                  <div className="box-border leading-[18.62px] text-center w-full mb-4 md:mb-0">{course.description}</div>
                </li>
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
