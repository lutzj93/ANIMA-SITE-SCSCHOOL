export interface CommunityFeature {
  icon: string;
  text: string;
}

export const communityFeatures: CommunityFeature[] = [
  {
    icon: "https://c.animaapp.com/meq52517QLvIgC/assets/67c7ed311dad25b7b3b026a9_check-square-fill.svg",
    text: "Chat with our community managers to keep consistent"
  },
  {
    icon: "https://c.animaapp.com/meq52517QLvIgC/assets/67c7ed311dad25b7b3b026a9_check-square-fill.svg",
    text: "Share your content and get feedback from others"
  },
  {
    icon: "https://c.animaapp.com/meq52517QLvIgC/assets/67c7ed311dad25b7b3b026a9_check-square-fill.svg",
    text: "Connect with other creators in the community for accountability"
  }
] as const;
