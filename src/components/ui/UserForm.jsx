import React from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

const validationSchema = Yup.object({
  name: Yup.string().required('Обязательно'),
  email: Yup.string().email('Неверный email').required('Обязательно'),
  amount: Yup.number().positive('Должно быть > 0').required('Обязательно'),
});

export const UserForm = ({ initialValues, onSubmit, buttonText }) => {
  const formik = useFormik({
    initialValues: initialValues || { name: '', email: '', amount: '', status: 'Pending' },
    validationSchema,
    onSubmit: (values) => onSubmit(values),
  });

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-4 pt-4">
      <div>
        <Label>Название сервиса</Label>
        <Input  name="name" {...formik.getFieldProps('name')} />
        {formik.touched.name && formik.errors.name && <p className="text-red-500 text-xs">{formik.errors.name}</p>}
      </div>
      <div>
        <Label>Email</Label>
        <Input name="email" {...formik.getFieldProps('email')} />
        {formik.touched.email && formik.errors.email && <p className="text-red-500 text-xs">{formik.errors.email}</p>}
      </div>
      <div>
        <Label>Сумма</Label>
        <Input type="number" name="amount" {...formik.getFieldProps('amount')} />
      </div>
      <Button type="submit" className="w-full">{buttonText}</Button>
    </form>
  );
};