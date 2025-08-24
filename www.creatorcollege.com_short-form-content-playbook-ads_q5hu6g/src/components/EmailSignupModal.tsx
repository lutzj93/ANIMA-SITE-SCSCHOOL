import React, { useState } from 'react';

interface EmailSignupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function EmailSignupModal({ isOpen, onClose }: EmailSignupModalProps) {
  const [formData, setFormData] = useState({
    first_name: '',
    email: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isError, setIsError] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSuccess(true);
    }, 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed items-center bg-black/60 box-border hidden justify-center min-h-[1000px] w-full z-[999] inset-[0%]">
      <div className="relative items-center bg-stone-100 box-border flex flex-col justify-center w-full z-10 px-8 py-6 rounded-[30px] md:w-[750px] md:py-10">
        <img src="https://c.animaapp.com/meq52517QLvIgC/assets/67c190cc627bc5336d0cac8a_CC_Logo_V1-Black.svg" alt="" className="box-border max-w-full w-[180px] mt-10 mb-8" />
        <div className="items-center box-border flex flex-col justify-center w-full md:w-[90%]">
          <h1 className="text-[34px] box-border hidden leading-[34px] text-center mt-5 mb-2.5 md:text-5xl md:leading-[48px]">Unlock even more exclusive workouts, recipes and mindfulness practices, all personalized for you for just $15.99</h1>
          <div className="items-center bg-stone-100 box-border flex flex-col h-full justify-center w-full border border-stone-300 pt-[30px] pb-2.5 px-3.5 rounded-[30px] border-solid md:pb-[30px] md:px-6">
            <div className="box-border">
              <p className="text-stone-700 text-2xl font-medium box-border leading-[31.2px] max-w-[600px] text-center font-sf_pro_display">Sign up to know when next launches<br className="box-border" /></p>
              <p className="text-stone-700 box-border block flex-col leading-[16.8px] text-center mb-3 font-sf_pro_display md:flex">Be the first to know about our next launches. Sign up for exclusive updates!<br className="box-border inline md:block" /></p>
            </div>
            <div className="self-center box-border w-full mt-1.5 mb-[15px]">
              <form name="email-form" aria-label="Email Form" className="box-border" onSubmit={handleSubmit}>
                <div className="box-border">
                  <input 
                    name="first_name" 
                    placeholder="Name" 
                    type="text" 
                    className="text-stone-900 text-base box-border block h-[52px] leading-[22.8571px] align-middle w-full mb-2.5 pl-5 pr-3 pt-4 pb-3.5 rounded-[10px]"
                    value={formData.first_name}
                    onChange={handleInputChange}
                  />
                  <input 
                    name="email" 
                    placeholder="Email" 
                    type="email" 
                    className="text-stone-900 text-base box-border block h-[52px] leading-[22.8571px] align-middle w-full mb-2.5 pl-5 pr-3 pt-4 pb-3.5 rounded-[10px]"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                  <div className="box-border hidden before:accent-auto before:text-zinc-800 before:table before:text-sm before:not-italic before:normal-nums before:font-normal before:col-end-2 before:col-start-1 before:row-end-2 before:row-start-1 before:tracking-[normal] before:leading-5 before:list-outside before:list-disc before:text-start before:indent-[0px] before:normal-case before:visible before:border-separate before:font-arial after:accent-auto after:clear-both after:text-zinc-800 after:table after:text-sm after:not-italic after:normal-nums after:font-normal after:col-end-2 after:col-start-1 after:row-end-2 after:row-start-1 after:tracking-[normal] after:leading-5 after:list-outside after:list-disc after:text-start after:indent-[0px] after:normal-case after:visible after:border-separate after:font-arial">
                    <input type="hidden" name="g" value="UK3web" className="bg-transparent box-border hidden leading-[normal] p-0" />
                    <input type="hidden" name="$fields" value="$first_name, $last_name" className="bg-transparent box-border hidden leading-[normal] p-0" />
                  </div>
                </div>
                <div className="box-border">
                  <input type="submit" value="Sign up" className="text-white text-base font-semibold bg-stone-950 box-border text-center text-nowrap w-full px-[15px] py-5 rounded-[15px]" />
                </div>
                <div className="box-border">
                  <div className="box-border">
                    <iframe src="https://challenges.cloudflare.com/cdn-cgi/challenge-platform/h/b/turnstile/if/ov2/av0/rcv/11p3z/0x4AAAAAAAQTptj2So4dx43e/auto/fbE/new/normal/auto/" title="Widget containing a Cloudflare security challenge"></iframe>
                    <input type="hidden" name="cf-turnstile-response" value="" className="text-black text-base bg-transparent box-border hidden leading-[normal] p-0 font-times_new_roman" />
                  </div>
                </div>
              </form>
              <div className="box-border">
                <div className={`items-center bg-white box-border hidden justify-center text-center mt-5 px-2.5 py-3.5 rounded-[15px] md:mt-[30px] md:py-5 ${isSubmitted ? 'block' : ''}`}>
                  <div className="text-sm box-border leading-[16.8px] md:text-base md:leading-5">Thank you for signing up! You'll be the first to know about our next launches.</div>
                </div>
              </div>
              <div role="region" aria-label="Email Form success" className={`bg-zinc-300 box-border hidden text-center p-5 ${isSuccess ? 'block' : ''}`}>
                <div className="box-border">Thank you! Your submission has been received!</div>
              </div>
              <div role="region" aria-label="Email Form failure" className={`bg-red-100 box-border hidden mt-2.5 p-2.5 ${isError ? 'block' : ''}`}>
                <div className="box-border">Oops! Something went wrong while submitting the form.</div>
              </div>
            </div>
          </div>
        </div>
        <div className="items-center box-border gap-x-4 flex flex-col justify-between gap-y-4 w-full md:gap-x-10 md:flex-row md:gap-y-10"></div>
        <img alt="" src="https://c.animaapp.com/meq52517QLvIgC/assets/67cf4b5058435c0659b6ef29_Vector.svg" className="absolute box-border max-w-full w-[18px] right-4 top-4 md:right-10 md:top-10" onClick={onClose} />
      </div>
    </div>
  );
}
