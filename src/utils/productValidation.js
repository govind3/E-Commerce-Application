import * as Yup from "yup";

export const productSchema = Yup.object({
  title: Yup.string().required("Product name is required"),

  price: Yup.number()
    .required("Price is required")
    .positive("Price must be positive"),

  category: Yup.string().required("Category is required"),

  description: Yup.string()
    .required("Description is required")
    .min(10, "Description too short"),

  image: Yup.string()
    .required("Image URL is required")
    .url("Invalid image URL"),
});
