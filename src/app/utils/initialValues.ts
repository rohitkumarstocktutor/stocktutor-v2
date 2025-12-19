import { ICourse, Iblog, Lesson, SubTopic } from "@/app/utils/types";

export const initialLessonState: Lesson = {
  title: "",
  duration: "",
  files: {
    fileType: "",
    file: "",
  },
  _id: "",
};

export const initialSubtopicState: SubTopic = {
  _id: "",
  title: "",
  lessons: [
    {
      title: "",
      duration: "",
      files: {
        fileType: "",
        file: "",
      },
      _id: "",
    },
  ],
};

export const initialCourseState: any = {
  _id: "",
  title: "",
  summary: "",
  shortSummary: "",
  cover: "",
  totalDuration: { hours: 0, minutes: 0 },
  difficulty: "",
  language: "",
  price: 0,
  mrp: 0,
  whatWillLearn: [],
  subTopics: [
    {
      _id: "",
      title: "",
      lessons: [
        {
          title: "",
          duration: "",
          files: {
            fileType: "",
            file: "",
          },
          _id: "",
        },
      ],
    },
  ],
  tutor: {
    name: "",
    qualification: "",
    image: "",
  },
  category: "",
  slug: "",
  createdAt: new Date(),
  updateAt: new Date(),
};

export const checkoutFormInitialValues = {
  name: "",
  email: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  state: "",
  city: "",
  country: "",
  pincode: "",
};

export const initialBlogValues: Iblog = {
  name: '',
  _id:'',
  author: '',
  priority: '',
  shortDescription: '',
  description: '',
  tags: '',
  viewCount: 0,
  filesArr: [
    {
      heading: '',
      filename: '',
    }
  ],
  slug: '',
  createdAt:'',
}