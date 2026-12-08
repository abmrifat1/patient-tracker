'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useDispatch } from 'react-redux';
import { addPatient } from '../store/slices/patientSlice';
import { v4 as uuidv4 } from 'uuid';
import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

const schema = z.object({
  name: z.string().min(3, 'Name must be at least 3 characters'),
  phone: z.string()
    .length(11, 'Phone number must be exactly 11 digits')
    .regex(/^\d+$/, 'Phone number must contain only numbers'),
  isActive: z.boolean(),
  condition: z.string()
});

type FormData = z.infer<typeof schema>;

export default function PatientForm() {
  const dispatch = useDispatch();
  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });

  const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { isActive: true },
  });

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, message: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const onSubmit = (data: FormData) => {
    dispatch(addPatient({ ...data, id: uuidv4() }));
    setToast({
      show: true,
      message: 'Patient is added successfully.'
    });
    reset();
  };

  return (
    <div className="bg-bgCard p-6 rounded-2xl border border-borderColor shadow-sm h-fit">
      {toast?.show && (
        <div className="absolute top-6 right-6 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-5 duration-300 z-50">
          <span className="text-sm font-medium">{toast?.message}</span>
          <button onClick={() => setToast({ show: false, message: '' })} className="hover:bg-red-600 p-1 rounded-md transition">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      <h2 className="text-lg font-bold mb-4">Add New Patient</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Patient Name</label>
          <input {...register('name')} className="h-7 w-full px-3 py-1 bg-bgMain border border-borderColor rounded-lg outline-none focus:ring-2 focus:ring-primary text-sm" placeholder="Khorshed Alam" />
          {errors?.name && <p className="text-red-500 text-xs mt-1">{errors?.name?.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Phone no</label>
          <input
            type="tel"
            maxLength={11}
            {...register('phone')}
            className="w-full px-3 h-7 py-1 bg-bgMain border border-borderColor rounded-lg outline-none focus:ring-2 focus:ring-primary text-sm"
            placeholder="01886407758"
          />
          {errors?.phone && <p className="text-red-500 text-xs mt-1">{errors?.phone?.message}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Condition</label>
          <input {...register('condition')} className="w-full px-3 h-7 py-1 bg-bgMain border border-borderColor rounded-lg outline-none focus:ring-2 focus:ring-primary text-sm" placeholder="Fever" />
        </div>
        <div className="flex items-center gap-2">
          <input type="checkbox" {...register('isActive')} className="w-4 h-4 accent-primary" id="active" />
          <label htmlFor="active" className="text-sm font-medium cursor-pointer">Is Active</label>
        </div>
        <button type="submit" className="w-full h-8 py-1 bg-primary hover:bg-primaryHover text-white rounded-lg font-semibold transition text-sm">
          Save Patient
        </button>
      </form>
    </div>
  );
}