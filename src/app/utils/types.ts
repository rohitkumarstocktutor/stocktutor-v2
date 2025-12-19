export interface ICourse {
  tutorImage: string;
  curriculum: { title: string; description: string; date: string; }[];
  _id: string;
  title: string;
  summary: string;
  shortSummary: string;
  ebook: string;
  coverApp: string;
  cover: string;
  priority: string;
  isFree: boolean;
  totalDuration: { hours: number; minutes: number };
  difficulty: string;
  language: string;
  price: number;
  mrp: number;
  whatWillLearn: string[];
  subTopics: [
    {
      _id: string;
      title: string;
      lessons: [
        {
          title: string;
          duration: string;
          files: {
            fileType: string;
            file: string;
          };
          _id: string;
        }
      ];
    }
  ];
  tutor: {
    name: string;
    qualification: string;
    image: string;
  };
  category: string;
  slug: string;
  createdAt: Date;
  updateAt: Date;
}

export interface SubTopic {
  _id: string;
  title: string;
  lessons: [
    {
      title: string;
      duration: string;
      files: {
        fileType: string;
        file: string;
      };
      _id: string;
    }
  ];
}

export interface Lesson {
  title: string;
  duration: string;
  files: {
    fileType: string;
    file: string;
  };
  _id: string;
}


export interface IOrder {
  _id: string;
  id: string;
  userId: string;
  addressObj: {
    addressLine1: string,
    addressLine2: string,
    name: string,
    phone: string,
    country: string,
    city: string,
    state: string,
    pincode: string
    addressType: string
  };
  courseArr: {
    courseId: string,
    variantId: string,
    courseName: string,
    variantName: string,
    customerSellPrice: number,
    gst: number,
    mrp: number,
    discountAmount: number,
    courseImage: string,
  }
  order_status: string;
  subtotalAmount: number;
  totalAmount: number;
  discountAmount: number;
  paymentObj: any

  createdAt: Date;
  updateAt: Date;
}

export interface Iblog {
  name: string;
  _id:string;
  author: string;
  priority: string;
  shortDescription: string;
  description: string;
  tags: string;
  viewCount: number;
  filesArr: [
    {
      heading: String;
      filename: String;
    }
  ];
  slug: string;
  createdAt:string;
}