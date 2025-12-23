import { useEffect } from "react";
import { useLazyFetchReservationQuery } from "../../../services/reservation/reservation";

export const AdminReservation = () => {
  const [
    fetchReservations,
    { data: reservations, isLoading, isError }
  ] = useLazyFetchReservationQuery();

  useEffect(() => {
    fetchReservations();
  }, [fetchReservations]);

  if (isLoading) return <p>در حال بارگذاری...</p>;
  if (isError) return <p>خطا در دریافت رزروها</p>;
  console.log(reservations);

  if (!reservations || reservations.length === 0) {
    return <p className="text-gray-500">رزروی ثبت نشده است</p>;
  }


  return (
    <div className="space-y-4">
      {reservations.map((res) => (
        <div
          key={res.id}
          className="border rounded-lg p-4 flex justify-between items-center"
        >
          <div>
            <p className="font-semibold">👤 {res.name}</p>
            <p>🏨 اتاق {res.roomId}</p>
            <p className="text-sm text-gray-500">
              📅 {res.checkIn} → {res.checkOut}
            </p>
          </div>

          <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm">
            فعال
          </span>
        </div>
      ))}
    </div>
  );
};
