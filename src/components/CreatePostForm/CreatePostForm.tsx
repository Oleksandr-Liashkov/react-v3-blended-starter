import * as Yup from "yup";
import { Field, Form, Formik, ErrorMessage, type FormikHelpers } from "formik";

import css from "./CreatePostForm.module.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createPost } from "../../services/postService";

interface FormValues {
  title: string;
  body: string;
}

const formValues: FormValues = {
  title: "",
  body: "",
};

interface PostFormProps {
  onClose: () => void;
}

const postFormSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, "At least 3 characters")
    .max(50, "Must be no more 50 characters")
    .required("Title is required"),
  body: Yup.string().max(500, "No more 500 characters").required("Content is required"),
});

export default function PostForm({ onClose }: PostFormProps) {
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["posts"],
      });
      alert("Post successfully created");
      onClose();
    },
  });

  const handleSubmit = (values: FormValues, actions: FormikHelpers<FormValues>) => {
    mutate(values);
    actions.resetForm();
  };

  return (
    <Formik initialValues={formValues} onSubmit={handleSubmit} validationSchema={postFormSchema}>
      <Form className={css.form}>
        <div className={css.formGroup}>
          <label htmlFor="title">Title</label>
          <Field id="title" type="text" name="title" className={css.input} />
          <ErrorMessage name="title" component="span" className={css.error} />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="body">Content</label>
          <Field id="body" as="textarea" name="body" rows="8" className={css.textarea} />
          <ErrorMessage name="body" component="span" className={css.error} />
        </div>

        <div className={css.actions}>
          <button type="button" className={css.cancelButton}>
            Cancel
          </button>
          <button type="submit" className={css.submitButton} disabled={isPending}>
            Create post
          </button>
        </div>
      </Form>
    </Formik>
  );
}
