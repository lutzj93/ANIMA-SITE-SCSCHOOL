import React from 'react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PaymentModal({ isOpen, onClose }: PaymentModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed items-center bg-black/60 box-border hidden justify-center min-h-[1000px] w-full z-[200] inset-[0%]">
      <div className="relative items-center bg-stone-100 box-border flex flex-col justify-center w-full z-10 px-8 py-6 rounded-[30px] md:w-[750px] md:py-10">
        <img src="https://c.animaapp.com/meq52517QLvIgC/assets/67c190cc627bc5336d0cac8a_CC_Logo_V1-Black.svg" alt="" className="box-border max-w-full w-[180px] mt-10 mb-8" />
        <div className="items-center box-border flex flex-col justify-center w-full md:w-[90%]">
          <h1 className="text-[34px] box-border hidden leading-[34px] text-center mt-5 mb-2.5 md:text-5xl md:leading-[48px]">Unlock even more exclusive workouts, recipes and mindfulness practices, all personalized for you for just $15.99</h1>
          <p className="text-stone-700 text-2xl font-medium box-border leading-[31.2px] max-w-[600px] text-center mb-0 font-sf_pro_display md:mb-3">You can pay $500 today to secure your spot and pay the balance of $2k before the start date<br className="box-border" /></p>
        </div>
        <div className="items-center box-border gap-x-4 flex flex-col justify-between gap-y-4 w-full md:gap-x-10 md:flex-row md:gap-y-10">
          <a href="https://checkout.creatorcollege.com/pay/price_1RExMNAzOIR97C6oBWNa4AQa:1?isEmbedded=1&isAuth=0&formFields=fullName:text:required_email:email:required_phoneNumber:phone:required&couponCodes=DEPOSIT&returnUrl=http://app.creatorcollege.com&isFutureUsage=1" className="text-zinc-100 text-base font-semibold bg-stone-950 box-border block text-center uppercase w-full my-0 px-4 py-5 rounded-[15px] font-sf_pro_display md:mt-5 md:mb-3">Pay $500</a>
        </div>
        <img alt="" src="https://c.animaapp.com/meq52517QLvIgC/assets/67cf4b5058435c0659b6ef29_Vector.svg" className="absolute box-border max-w-full w-[18px] right-4 top-4 md:right-10 md:top-10" onClick={onClose} />
      </div>
    </div>
  );
}
