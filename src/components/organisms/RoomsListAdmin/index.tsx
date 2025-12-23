import { toast } from "react-toastify";
import { useLazyFetchRoomsQuery } from "../../../services/rooms/rooms";
import { useRemoveRoomMutation } from "../../../services/rooms/rooms";
import { useEffect } from "react";
import { ThreeDots } from "react-loader-spinner";

export const RoomsListAdmin = () => {
  const [Rooms, { data, isLoading }] = useLazyFetchRoomsQuery();
  const [removeRoom, { isLoading: isDeleting }] = useRemoveRoomMutation();

    const RoomsRequest = () => {
      Rooms()
        .unwrap()
        .then((res) => {
          console.log("API RESPONSE:", res);
        })
        .catch((err) =>
          toast.error(err.data ? err.data.resMessage : "دیتا دریافت نشد!")
        );
    };

    useEffect(() => {
      RoomsRequest();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

 if (isLoading)
    return (
        <div className="flex items-center justify-center h-screen">
          <ThreeDots
            height="150"
            width="150"
            radius="9"
            color="#be123c"
            ariaLabel="three-dots-loading"
            wrapperStyle={{ margin: "20px" }}
            wrapperClass="custom-loader"
            visible={true}
          />
        </div>

    );
  if (!Rooms || Rooms.length === 0)
    return <p className="text-gray-400">اتاقی وجود ندارد</p>;

  const handleDeleteRoom = async (id: number) => {
  if (!confirm("آیا از حذف این اتاق مطمئن هستید؟")) return;

  try {
    await removeRoom(id).unwrap();
    toast.success("اتاق با موفقیت حذف شد");
    Rooms();
  } catch {
    toast.error("خطا در حذف اتاق");
  }
};

  return (
    <div className="grid grid-cols-3 gap-4">
      {data?.map((room) => (
        <div
          key={room.id}
          className="border rounded p-3 shadow-sm"
        >
          <h3 className="font-bold">
            اتاق {room.roomNumber}
          </h3>

          <p>ظرفیت: {room.capacity}</p>
          <p>قیمت: {room.pricePerNight}</p>
          <p className="text-sm text-gray-500">
            وضعیت: {room.status}
          </p>

          <button
            onClick={() => handleDeleteRoom(room.id)}
            disabled={isDeleting}
            className="mt-3 w-full-lg bg-red-500 text-white py-1 px-3 rounded hover:bg-red-700 disabled:opacity-50"
          >
            حذف اتاق
          </button>
        </div>
      ))}
    </div>
  );
};
