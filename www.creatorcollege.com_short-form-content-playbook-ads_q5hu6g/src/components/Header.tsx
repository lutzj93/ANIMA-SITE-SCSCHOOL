import React from 'react';

export function Header() {
  return (
    <section className="relative bg-zinc-100 box-border pt-4 md:pt-6">
      <div role="banner" className="relative items-start bg-transparent box-border flex justify-between z-[1000] px-4 md:block md:justify-center md:px-0 before:accent-auto before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:min-h-[auto] before:min-w-[auto] before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial before:md:min-h-0 before:md:min-w-0 after:accent-auto after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:min-h-[auto] after:min-w-[auto] after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial after:md:min-h-0 after:md:min-w-0">
        <div className="box-border min-h-[auto] min-w-[auto] px-4 md:min-h-0 md:min-w-0 md:px-10">
          <div className="box-border max-w-[960px] w-full mx-auto">
            <div className="items-center box-border flex justify-center pb-4 md:pb-6">
              <a href="#" className="relative box-border block float-left pl-2.5 md:pl-0">
                <img src="https://c.animaapp.com/meq52517QLvIgC/assets/67c190cc627bc5336d0cac8a_CC_Logo_V1-Black.svg" alt="" className="box-border inline-block h-10 max-w-full object-contain w-[150px] md:h-16 md:w-[250px]" />
              </a>
            </div>
          </div>
        </div>
        <div className="absolute box-border hidden w-full overflow-hidden top-full inset-x-0"></div>
      </div>
    </section>
  );
}
