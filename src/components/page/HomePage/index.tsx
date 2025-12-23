import { useNavigate } from "react-router-dom";
import { FaBed, FaUserShield } from "react-icons/fa";

export const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white flex items-center justify-center px-6">
      <div className="w-full max-w-4xl">

        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-800">
            سیستم مدیریت و رزرو اتاق
          </h1>
          <p className="text-gray-500 mt-2">
            مسیر خود را انتخاب کنید
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div
            onClick={() => navigate("/rooms")}
            className="group cursor-pointer rounded-2xl bg-white shadow-sm border border-gray-100 p-8 hover:shadow-md transition"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl">
                <FaBed />
              </div>
              <h2 className="text-xl font-semibold text-gray-800">
                رزرو اتاق
              </h2>
            </div>

            <p className="text-gray-500 mb-8 leading-relaxed">
              مشاهده لیست اتاق‌ها، جستجو بر اساس ظرفیت و ثبت رزرو به‌صورت سریع و آسان
            </p>

            <button className="text-indigo-600 font-medium group-hover:underline">
              ورود به بخش رزرو →
            </button>
          </div>

          <div
            onClick={() => navigate("/login")}
            className="group cursor-pointer rounded-2xl bg-gray-900 text-white p-8 hover:bg-gray-800 transition"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-xl">
                <FaUserShield />
              </div>
              <h2 className="text-xl font-semibold">
                پنل مدیریت
              </h2>
            </div>

            <p className="text-gray-300 mb-8 leading-relaxed">
              مدیریت اتاق‌ها، مشاهده مسافران و کنترل کامل اطلاعات سیستم
            </p>

            <button className="text-white font-medium group-hover:underline">
              ورود به پنل ادمین →
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

