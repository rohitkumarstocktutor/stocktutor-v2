import * as yup from "yup";

const phoneRegExp = /^((\\+[1-9]{1,4}[ \\-]*)|(\\([0-9]{2,3}\\)[ \\-]*)|([0-9]{2,4})[ \\-]*)*?[0-9]{3,4}?[ \\-]*[0-9]{3,4}?$/

export const profileschema = yup.object().shape({
    name: yup.string().required("Name is a required field"),
    email: yup.string().required("Email is a required field"),
    phone: yup.string(),
    image: yup.string().nullable().notRequired(),
    address: yup.string().nullable().notRequired(),
    parent_phone: yup.string().nullable().notRequired(),
    dob: yup.string().nullable().notRequired(),
    gender: yup.string().nullable().notRequired(),
    school: yup.string().nullable().notRequired(),
  });