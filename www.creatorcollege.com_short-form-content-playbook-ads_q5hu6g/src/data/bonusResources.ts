export interface BonusResource {
  title: string;
  image: string;
  sizes: string;
  className: string;
}

export const bonusResources: BonusResource[] = [
  {
    title: "Jun's Script Template",
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/686d0329022c7179c2c2567a_6_(2).png",
    sizes: "(max-width: 1080px) 100vw, 1080px",
    className: "box-border max-w-full"
  },
  {
    title: "Content Calendar",
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/686d03295fd01b709672529c_7.png",
    sizes: "(max-width: 1080px) 100vw, 1080px",
    className: "box-border max-w-full"
  },
  {
    title: "100 Content Ideas",
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/686d0329a2d6c416685b69d3_4_(2).png",
    sizes: "(max-width: 479px) 100vw, 377px",
    className: "box-border h-[377px] max-w-full object-contain"
  },
  {
    title: "50 Short-Form Content Prompts",
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/686d0329e958ad66e6286e2f_5_(1).png",
    sizes: "(max-width: 1080px) 100vw, 1080px",
    className: "box-border max-w-full"
  },
  {
    title: "100 Hooks",
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/686d032914695dda2ca5a1df_3_(1).png",
    sizes: "(max-width: 1080px) 100vw, 1080px",
    className: "box-border max-w-full"
  },
  {
    title: "Reflection worksheet",
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/686f8ad41b885539343a613e_SFCP_Resources_for_Web.png",
    sizes: "(max-width: 1080px) 100vw, 1080px",
    className: "box-border max-w-full"
  },
  {
    title: "Filming Checklist",
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/686d0329a2d6c416685b69a7_1_(1).png",
    sizes: "(max-width: 1080px) 100vw, 1080px",
    className: "box-border max-w-full"
  }
] as const;
