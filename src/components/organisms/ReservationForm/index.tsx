import { useActionState, useEffect } from "react";
import { toast } from "react-toastify";
import {
  useLazyFetchRoomsQuery,
  useUpdateRoomStatusMutation,
} from "../../../services/rooms/rooms";
import type { IRoomModel } from "../../../models";
import { useSaveReservationMutation } from "../../../services/reservation/reservation";
// import { useLazyAddReservationQuery } from "../../../services/reservation/reservation";

type ReservationState = {
  status: "idle" | "success" | "error";
  message?: string;
};
  type ReservationFormProp ={
    onSuccess?: ()=> void;
  }

async function reserveRoomAction(
  _prevState: ReservationState,
  formData: FormData
): Promise<ReservationState> {
  const name = formData.get("name");
  const checkIn = formData.get("checkIn");
  const checkOut = formData.get("checkOut");


  if (!name || !checkIn || !checkOut) {
    return {
      status: "error",
      message: "لطفاً همه فیلدها را پر کنید",
    };
  }
  return {
    status: "success",
    message: "رزرو با موفقیت ثبت شد",
  };
}

export const ReservationForm = ({onSuccess}: ReservationFormProp ) => {
  const [fetchRooms, { data: rooms, isFetching }] =
    useLazyFetchRoomsQuery();

  const [updateStatus, { isLoading }] =
    useUpdateRoomStatusMutation();

  const [saveReservation] = useSaveReservationMutation();

  const [state, formAction, isPending] = useActionState(
    reserveRoomAction,
    { status: "idle" }
  );

  useEffect(() => {
    fetchRooms();
  }, [fetchRooms]);

  const handleLocalSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const roomNumber = formData.get("roomNumber");

    if (!name || !roomNumber) {
      toast.warn("لطفاً اطلاعات را کامل وارد کنید");
      return;
    }

    const room = rooms?.find(
      (r: IRoomModel) => r.roomNumber === Number(roomNumber)
    );

    if (!room) {
      toast.error("اتاقی با این شماره پیدا نشد");
      return;
    }

    if (room.status === "reserved") {
      toast.warn("این اتاق قبلاً رزرو شده");
      return;
    }

    try {
      await updateStatus({
        id: room.id,
        status: "reserved",
      }).unwrap();
      fetchRooms();

      await saveReservation({
        id: room.id,
        roomId: room.roomNumber,
        name: String(name),
        email: String(formData.get("email")),
        checkIn: String(formData.get("checkIn")),
        checkOut: String(formData.get("checkOut")),
        status: "reserved",
      });

      toast.success("اتاق با موفقیت رزرو شد");
      event.currentTarget.reset();
    } catch {
      toast.error("خطا در تغییر وضعیت اتاق");
    }
    if (onSuccess) onSuccess();
  };

  if (isFetching || isLoading) {
    return <p>در حال بارگذاری...</p>;
  }

  return (
  <div className="flex items-center justify-center">
    <form
      action={formAction}
      onSubmit={handleLocalSubmit}
      className="max-w-md space-y-4 border p-6 rounded-lg"
    >
      <h2 className="text-xl font-bold">رزرو اتاق</h2>

      <input name="name" placeholder="نام مسافر" className="border p-2 w-full rounded" />
      <input name="email" placeholder="ایمیل" className="border p-2 w-full rounded" />
      <input name="roomNumber" placeholder="شماره اتاق" className="border p-2 w-full rounded" />
      <input name="checkIn" type="date" className="border p-2 w-full rounded" />
      <input name="checkOut" type="date" className="border p-2 w-full rounded" />

      <button
        type="submit"
        disabled={isPending}
        className="bg-blue-600 text-white p-2 rounded w-full"
      >
        {isPending ? "در حال ثبت..." : "ثبت رزرو"}
      </button>

      {state.status === "error" && (
        <p className="text-red-600 text-sm">{state.message}</p>
      )}

      {state.status === "success" && (
        <p className="text-green-600 text-sm">{state.message}</p>
      )}
    </form>
    </div>
  );
};
