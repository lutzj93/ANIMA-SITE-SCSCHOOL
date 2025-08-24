import React from 'react';

export function StudyProgramSection() {
  return (
    <section className="items-center bg-zinc-100 box-border hidden flex-col justify-center py-[60px] md:py-20">
      <div className="box-border px-4 md:px-10">
        <div className="items-center box-border flex flex-col justify-center max-w-[1200px] w-full mx-auto">
          <div className="items-center box-border flex flex-col justify-center">
            <div className="items-center box-border gap-x-4 flex flex-col justify-start max-w-[800px] gap-y-4 w-full mb-8">
              <div className="bg-slate-900 box-border hidden border mb-1 px-[30px] py-2.5 rounded-[30px] border-solid border-white/20">
                <p className="text-white text-base box-border tracking-[2px] leading-[26px] max-w-full text-center w-full md:max-w-[650px] md:w-auto">500+ Success stories to date</p>
              </div>
              <h1 className="text-stone-700 text-2xl font-bold box-border leading-6 text-center w-full font-sf_pro_display md:text-[52px] md:leading-[52px]">Personalized study program so you can get the most value</h1>
              <p className="text-stone-700 text-sm box-border leading-[18.62px] max-w-none text-center w-full mb-4 font-sf_pro_display md:text-[17px] md:leading-[22.61px] md:max-w-[650px] md:mb-0">You can attend all classes but we want to make sure you attend the highlighted ones to help you reach your goals.</p>
            </div>
          </div>
          <div className="items-center box-border gap-x-4 flex flex-col auto-cols-[1fr] grid-cols-[1fr_1fr] grid-rows-[auto] justify-start max-w-none gap-y-4 md:[align-items:normal] md:gap-x-10 md:grid md:flex-row md:justify-normal md:max-w-[1000px] md:gap-y-10">
            <img sizes="(max-width: 1080px) 100vw, 1080px" alt="" src="https://c.animaapp.com/meq52517QLvIgC/assets/6848639621f9f9cbc72627f6_2_(3).png" className="box-border max-w-full w-full" />
            <img sizes="(max-width: 1080px) 100vw, 1080px" alt="" src="https://c.animaapp.com/meq52517QLvIgC/assets/684863aa90f4c8e5c584d91a_3_(3).png" className="box-border max-w-full w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
