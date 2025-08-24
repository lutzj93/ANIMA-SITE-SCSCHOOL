export interface CarouselItem {
  image: string;
  text: string;
}

export interface CourseItem {
  image: string;
  number: string;
  imageContainerClass: string;
  primaryImage: string;
  secondaryImage: string;
  title: string;
  videoCount: string;
  description: string;
}

export interface TabContentData {
  carouselItems: CarouselItem[];
  courseItems: CourseItem[];
}

export interface TabData {
  title: string;
  content: TabContentData;
}

const createCarouselItems = (): CarouselItem[] => 
  Array.from({ length: 21 }, () => ({
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/67c7dd635eb03bb224ffdbad_1M_PLAYBOOK.png",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
  }));

const createCourseItems = (): CourseItem[] => [
  {
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/67c7dd635eb03bb224ffdbad_1M_PLAYBOOK.png",
    number: "1",
    imageContainerClass: "items-center box-border hidden flex-col h-full justify-between mt-[-43px] w-auto mb-0 md:flex-row md:h-auto md:justify-center md:w-full md:mt-8 md:mb-4",
    primaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed39a7_line_(9).svg",
    secondaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed3990_line_(6).svg",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    videoCount: "23 Videos",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
  },
  {
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/67c7dd635eb03bb224ffdbad_1M_PLAYBOOK.png",
    number: "2",
    imageContainerClass: "items-center box-border hidden flex-col h-full justify-between mt-[-90px] w-auto mb-0 md:flex-row md:h-auto md:justify-center md:w-full md:mt-8 md:mb-4",
    primaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed39a8_line_(12).svg",
    secondaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed398f_line_(7).svg",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    videoCount: "41 Videos",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
  },
  {
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/67c7dd635eb03bb224ffdbad_1M_PLAYBOOK.png",
    number: "3",
    imageContainerClass: "items-center box-border hidden flex-col h-full justify-between mt-[-90px] w-auto mb-0 md:flex-row md:h-auto md:justify-center md:w-full md:mt-8 md:mb-4",
    primaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed39a8_line_(12).svg",
    secondaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed398f_line_(7).svg",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    videoCount: "21 Videos",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
  },
  {
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/67c7dd635eb03bb224ffdbad_1M_PLAYBOOK.png",
    number: "4",
    imageContainerClass: "items-center box-border hidden flex-col h-full justify-between mt-[-90px] w-auto mb-0 md:flex-row md:h-auto md:justify-center md:w-full md:mt-8 md:mb-4",
    primaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed39a8_line_(12).svg",
    secondaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed398f_line_(7).svg",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    videoCount: "25 Videos",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
  },
  {
    image: "https://c.animaapp.com/meq52517QLvIgC/assets/67c7dd635eb03bb224ffdbad_1M_PLAYBOOK.png",
    number: "5",
    imageContainerClass: "items-center box-border hidden flex-col h-full justify-between w-auto my-0 md:flex-row md:h-auto md:justify-center md:w-full md:mt-8 md:mb-4",
    primaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed398e_line_(5).svg",
    secondaryImage: "https://c.animaapp.com/meq52517QLvIgC/assets/67c8280d6de1d18b9aed3991_line_(8).svg",
    title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
    videoCount: "30 Videos",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit"
  }
];

export const tabData: TabData[] = [
  {
    title: "Lorem ipsum",
    content: {
      carouselItems: createCarouselItems(),
      courseItems: createCourseItems()
    }
  },
  {
    title: "Lorem ipsum",
    content: {
      carouselItems: createCarouselItems(),
      courseItems: createCourseItems()
    }
  },
  {
    title: "Lorem ipsum",
    content: {
      carouselItems: createCarouselItems(),
      courseItems: createCourseItems()
    }
  },
  {
    title: "Lorem ipsum",
    content: {
      carouselItems: createCarouselItems(),
      courseItems: createCourseItems()
    }
  },
  {
    title: "Lorem ipsum",
    content: {
      carouselItems: createCarouselItems(),
      courseItems: createCourseItems()
    }
  }
] as const;
