import * as Yup from "yup";
import { ErrorMessage, Field, Form, Formik } from "formik";

import css from "./EditPostForm.module.css";
import type { Post } from "../../types/post";

interface EditFormPostProps {
  editedPost: Post;
  onClose: () => void;
}

export default function EditPostForm({ editedPost, onClose }: EditFormPostProps) {
  const handleSubmit = (values: Post) => {
    console.log(values);
  };
  return (
    <Formik initialValues={editedPost} onSubmit={handleSubmit}>
      <Form className={css.form}>
        <div className={css.formGroup}>
          <label htmlFor="title">Title</label>
          <Field id="title" type="text" name="title" className={css.input} />
          <ErrorMessage name="title" component="span" className={css.error} />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="body">Content</label>
          <Field id="body" as="textarea" name="body" rows={8} className={css.textarea} />
          <ErrorMessage name="body" component="span" className={css.error} />
        </div>

        <div className={css.actions}>
          <button type="button" className={css.cancelButton}>
            Cancel
          </button>
          <button type="submit" className={css.submitButton} disabled={false}>
            Edit post
          </button>
        </div>
      </Form>
    </Formik>
  );
}
