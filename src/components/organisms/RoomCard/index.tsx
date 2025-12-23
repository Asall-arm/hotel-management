import type { IRoomModel } from "../../../models";
import { RoomMeta } from "../../molecules/RoomMeta";
import { PriceTag } from "../../molecules/PriceTag";
import { StatusBadge } from "../../molecules/StatusBadge";

interface RoomCardProps {
  room: IRoomModel;
  // onSelect: (roomId: number) => void;
}

export const RoomCard = ({ room }: RoomCardProps) => {
  return (
    <div className="border rounded-lg p-4 flex flex-col gap-3 shadow-sm">
      <div className="flex justify-between">
        <h3 className="font-bold">اتاق {room?.roomNumber}</h3>
        <StatusBadge status={room?.status} />
        {/* {room?.status === "available" ? " خالی" : " رزرو شده"} */}
      </div>
        <p>مشخصات: {room?.description}</p>

      <RoomMeta capacity={room?.capacity} />
      <PriceTag price={room?.pricePerNight} />
{/*
      <Button
        label="رزرو"
        disabled={room?.status !== "available"}
        // onClick={() => onSelect(room.id)}
      /> */}
    </div>
  );
};
