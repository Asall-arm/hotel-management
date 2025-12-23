import { useEffect, useState } from "react";
import { useLazyFetchRoomsQuery } from "../../../services/rooms/rooms.ts";
import { toast } from "react-toastify";
// import type { IRoomModel } from "../../models";
import { Tabs } from "../../molecules/index.ts";
import { ReservationForm } from "../../organisms/ReservationForm/index.tsx";
import { ThreeDots } from "react-loader-spinner";
import { RoomCard } from "../../organisms/index.tsx";
import { SearchFunction } from "../../molecules/SearchFunction/index.tsx";
// import type { IRoomModel } from "../../../models/index.ts";

export const RoomsPage = () => {
  const [searchValue, setSearchValue] = useState("");
  const [Rooms, { data, isLoading, isFetching }] = useLazyFetchRoomsQuery();

  const [activeTab, setActiveTab] = useState<"list" | "reserve">("list");
  // const [selectedRoomId, setSelectedRoomId] = useState<number | null>(null);

  const handleSearch = () => {
    Rooms();
  };

  const RoomsRequest = () => {
    Rooms()
      .unwrap()
      .then((res) => {
        console.log("API RESPONSE", res);
      })
      .catch((err) =>
        toast.error(err.data ? err.data.resMessage : "دیتا دریافت نشد!")
      );
  };

  useEffect(() => {
    RoomsRequest();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // رزرو
  // const handleSelectRoom = (roomId:number) =>{
  //   setSelectedRoomId(roomId);
  //   setActiveTab("reserve");
  // }

  if (isLoading)
    if (isFetching)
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

  const filteredRooms = data?.filter((room) =>
    room.roomNumber.toString().includes(searchValue)
  );

  return (
    <div className="min-h-screen bg-gray-50/50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <Tabs activeTab={activeTab} onChange={setActiveTab} />
        {/* <div className="flex justify-center"> */}
        <section>
          {activeTab === "list" && (
            <>
              <div className="w-full max-w-lg">
                <SearchFunction
                  value={searchValue}
                  onChange={setSearchValue}
                  onSearch={handleSearch}
                  placeholder="جست‌وجو بر اساس شماره اتاق"
                />
              </div>
              <div className="grid grid-cols-3 gap-6 p-6">
                {filteredRooms?.map((room) => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            </>
          )}

          {activeTab === "reserve" && (
            <div className=" col-span-3">
              <p className="text-gray-500 mb-4">
                لطفاً شماره اتاق مورد نظر را وارد کنید
              </p>
              <ReservationForm onSuccess={() => setActiveTab("list")} />
            </div>
          )}
        </section>
      </div>
    </div>
    // </div>
  );
};
