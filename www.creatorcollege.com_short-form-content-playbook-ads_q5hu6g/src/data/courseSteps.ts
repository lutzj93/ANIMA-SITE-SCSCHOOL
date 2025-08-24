export interface CourseStep {
  title: string;
  description: string;
  mobileImage: string;
  desktopImage: string;
}

export const courseSteps: CourseStep[] = [
  {
    title: "1. My journey of learning how to create content that works",
    description: "I walk through how I started creating, what I used to get wrong, and the shift that helped me go from guessing on content to building an audience with intent.",
    mobileImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795af24f27e1e0cfc556_Jun_Thumbs_SFCP_JUN_M1_V1.jpg",
    desktopImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795af24f27e1e0cfc556_Jun_Thumbs_SFCP_JUN_M1_V1.jpg"
  },
  {
    title: "2. The mindset to avoid burnout",
    description: "Most creators stop before it works. I explain what actually gets in the way, how to reframe it, and how to stay consistent when the numbers aren't there yet.",
    mobileImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795a6c0fb8768423ca31_Jun_Thumbs_SFCP_JUN_M1_V2.jpg",
    desktopImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795a6c0fb8768423ca31_Jun_Thumbs_SFCP_JUN_M1_V2.jpg"
  },
  {
    title: "3. What content to post",
    description: "This is how to figure out what to say - even if you think you have nothing to offer. I help you create a clear message and repeatable structure to post with purpose.",
    mobileImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795aca902947fe5872bd_Jun_Thumbs_SFCP_JUN_M1_V3.jpg",
    desktopImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795aca902947fe5872bd_Jun_Thumbs_SFCP_JUN_M1_V3.jpg"
  },
  {
    title: "4. Boosting your engagement through trends",
    description: "Most people use trends wrong. I show you how I think about virality, what makes a trend worth using, and how to adapt it to fit your brand without getting lost.",
    mobileImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795a1b14f3c144ef9f13_Jun_Thumbs_SFCP_JUN_M1_V4.jpg",
    desktopImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795a1b14f3c144ef9f13_Jun_Thumbs_SFCP_JUN_M1_V4.jpg"
  },
  {
    title: "5. Content Production System",
    description: "I break down my filming, editing, batching, and publishing flow from end to end. So you can start to produce the right content easily.",
    mobileImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795a5dcda6863323d470_Jun_Thumbs_SFCP_JUN_M1_V5.jpg",
    desktopImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795a5dcda6863323d470_Jun_Thumbs_SFCP_JUN_M1_V5.jpg"
  },
  {
    title: "6. Fixing Bad Content",
    description: "I explain the gap between what creators think is good and what actually performs. You'll learn how to assess, tweak, and upgrade your content in real time without overthinking it.",
    mobileImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795a9f126f795b502be3_Jun_Thumbs_SFCP_JUN_M1_V6.png",
    desktopImage: "https://c.animaapp.com/meq52517QLvIgC/assets/6866795a9f126f795b502be3_Jun_Thumbs_SFCP_JUN_M1_V6.png"
  }
] as const;
