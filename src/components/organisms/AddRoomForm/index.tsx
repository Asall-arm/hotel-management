import { useState } from "react";
import { useAddRoomMutation } from "../../../services/rooms/rooms";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css"; // حتماً این فایل CSS را وارد کنید
import type { IRoomModel, RoomStatusType } from "../../../models";

const formDataInitialize: IRoomModel = {
 id: 0,
 roomNumber: 0,
 capacity: 0,
 pricePerNight: 0,
 status: "available",
 }
export const AddRoomForm = () => {
 const [form, setForm] = useState<IRoomModel>(formDataInitialize);

 const [addRoom, { isLoading }] = useAddRoomMutation();

 const handleSubmit = async (e: React.FormEvent) => {
 e.preventDefault();

 if (!form.roomNumber || !form.capacity || !form.pricePerNight) {
 toast.warn("لطفاً تمام فیلدها را پر کنید");
 return;
 }

 try {
 await addRoom({
 roomNumber: Number(form.roomNumber),
 capacity: Number(form.capacity),
 pricePerNight: Number(form.pricePerNight),
 status: form.status,
 description: "اتاق جدید",
 }).unwrap();

 toast.success(" اتاق جدید با موفقیت به لیست اضافه شد", {
 position: "top-center",
 autoClose: 3000,
 });

 setForm(formDataInitialize);
 // eslint-disable-next-line @typescript-eslint/no-explicit-any
 } catch (error: any) {
 toast.error(error?.data?.message || "خطا در افزودن اتاق");
 }
 };

return (
 <div className="min-h-[80vh] flex items-center justify-center p-4" dir="rtl">
 <ToastContainer rtl />

 <form
 onSubmit={handleSubmit}
 className="w-full max-w-lg bg-white shadow-2xl rounded-2xl p-8 border border-gray-100 space-y-6 transition-all"
 >
 <div className="text-center space-y-2">
 <h2 className="text-2xl font-extrabold text-gray-800">افزودن اتاق جدید</h2>
 <p className="text-sm text-gray-500">مشخصات اتاق را جهت ثبت در سامانه وارد کنید</p>
 </div>

 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
 <div className="space-y-1">
 <label className="text-sm font-medium text-gray-700 mr-1">شماره اتاق</label>
 <input
 placeholder="مثلاً 101"
 value={form.roomNumber}
 onChange={(e) => setForm({ ...form, roomNumber: Number(e.target.value) })}
 className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-gray-50"
 />
 </div>

 <div className="space-y-1">
 <label className="text-sm font-medium text-gray-700 mr-1">ظرفیت (نفر)</label>
 <input
 type="number"
 placeholder="مثلاً 3"
 value={form.capacity}
 onChange={(e) => setForm({ ...form, capacity: Number(e.target.value) })}
 className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-gray-50"
 />
 </div>
 </div>

 <div className="space-y-1">
 <label className="text-sm font-medium text-gray-700 mr-1">قیمت هر شب (تومان)</label>
 <input
 type="number"
 placeholder="مثلاً 1,500,000"
 value={form.pricePerNight}
 onChange={(e) => setForm({ ...form, pricePerNight: Number(e.target.value) })}
 className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-gray-50"
 />
 </div>

 <div className="space-y-1">
 <label className="text-sm font-medium text-gray-700 mr-1">وضعیت اولیه</label>
 <select
 value={form.status}
 onChange={(e) => setForm({ ...form, status: (e.target.value as RoomStatusType) })}
 className="w-full border border-gray-200 p-3 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all bg-gray-50 appearance-none"
 >
 <option value="available"> آزاد و آماده رزرو</option>
 <option value="reserved"> رزرو شده</option>
 </select>
 </div>

 <button
 type="submit"
 disabled={isLoading}
 className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all transform active:scale-[0.98] disabled:opacity-50 disabled:active:scale-100"
 >
 {isLoading ? (
 <span className="flex items-center justify-center gap-2">
 <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
 در حال پردازش...
 </span>
 ) : (
 "ثبت و انتشار اتاق"
 )}
 </button>
 </form>
 </div>
 );
};