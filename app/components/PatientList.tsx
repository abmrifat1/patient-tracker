'use client';
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store';
import { deletePatient } from '../store/slices/patientSlice';
import { Trash2 } from 'lucide-react';
import { Patient } from '../types';
import DeleteModal from './DeleteModal';
import { X } from 'lucide-react';

export default function PatientList() {
  const patients = useSelector((state: RootState) => state?.patients?.patients);
  const dispatch = useDispatch();

  const [toast, setToast] = useState<{ show: boolean; message: string }>({ show: false, message: '' });

  const [currentPage, setCurrentPage] = useState(1);
  const [deleteTarget, setDeleteTarget] = useState<Patient | null>(null);
  const itemsPerPage = 10;

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = patients?.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(patients?.length / itemsPerPage);

  useEffect(() => {
    if (toast.show) {
      const timer = setTimeout(() => {
        setToast({ show: false, message: '' });
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [toast.show]);

  const handleDelete = () => {
    if (deleteTarget) {
      dispatch(deletePatient(deleteTarget.id));
      setDeleteTarget(null);
      setToast({
        show: true,
        message: 'Patient is deleted successfully.'
      });
    }
  };

  return (
    <div className="bg-bgCard p-6 rounded-2xl border border-borderColor shadow-sm flex flex-col h-full">
      {toast?.show && (
        <div className="absolute top-6 right-6 bg-green-500 text-white px-4 py-3 rounded-lg shadow-lg flex items-center gap-3 animate-in fade-in slide-in-from-top-5 duration-300 z-50">
          <span className="text-sm font-medium">{toast?.message}</span>
          <button onClick={() => setToast({ show: false, message: '' })} className="hover:bg-red-600 p-1 rounded-md transition">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      <h2 className="text-lg font-bold mb-4">Patients List ({patients?.length})</h2>

      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="bg-bgMain text-textMuted border-b border-borderColor">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Phone</th>
              <th className="px-4 py-3 font-medium">Condition</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-borderColor">
            {currentItems.length > 0 ? currentItems.map((p) => (
              <tr key={p?.id} className="hover:bg-bgMain/50 transition">
                <td className="px-4 py-3 font-medium">{p?.name}</td>
                <td className="px-4 py-3 text-primary">{p?.phone}</td>
                <td className="px-4 py-3 text-primary">{p?.condition}</td>
                <td className="px-4 py-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${p?.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {p?.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => setDeleteTarget(p)} className="p-1.5 text-red-500 hover:bg-red-50 rounded-md transition">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            )) : (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-textMuted">No Patients added yet.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-borderColor">
          <span className="text-sm text-textMuted">Page {currentPage} of {totalPages}</span>
          <div className="flex gap-2">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} className="px-3 py-1 text-sm border border-borderColor rounded-md disabled:opacity-50 hover:bg-bgMain">Prev</button>
            <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p + 1)} className="px-3 py-1 text-sm border border-borderColor rounded-md disabled:opacity-50 hover:bg-bgMain">Next</button>
          </div>
        </div>
      )}

      <DeleteModal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        name={deleteTarget?.name || ''}
      />
    </div>
  );
}