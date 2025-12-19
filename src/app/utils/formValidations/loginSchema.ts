import * as yup from "yup";

export const loginSchema = yup.object().shape({
  password: yup.string().min(4,"Password length must be atleast 4").required("This field is required"),
  email: yup
    .string()
    .email("Please enter a valid email")
    .required("This field is required"),
});
