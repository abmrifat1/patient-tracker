'use client';
import PatientForm from "../components/PatientForm";
import PatientList from "../components/PatientList";

export default function DashboardContent() {
  return (
    <div className="h-full flex flex-col gap-6">
      <div>
        <h2 className="text-2xl font-bold">Patients Management</h2>
        <p className="text-textMuted text-sm mt-1">Manage all patients and their condition.</p>
      </div>

      <div className="flex flex-col lg:grid lg:grid-cols-3 gap-6 flex-1">
        <div className="lg:col-span-1">
          <PatientForm />
        </div>
        <div className="lg:col-span-2">
          <PatientList />
        </div>
      </div>
    </div>
  );
}