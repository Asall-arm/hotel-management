// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface ResponseModel<T = any>{
    info?: T;
    resMessage?: string;
    resCode?: number;
}

export type RoomStatusType = "available" | "reserved"


export interface IRoomModel {
  id: number;
  roomNumber: number;
  capacity: number;
  pricePerNight: number;
  status: RoomStatusType;
  description?: string;
  // invalidatesTags?: string
}


export interface IReservationModel {
  // [x: string]: React.ReactNode;
  name: string;
  checkOut: string;
  checkIn: string;
  id: number;
  roomNumber: number;
  capacity: number;
  pricePerNight: number;
  status: RoomStatusType;
  description?: string;
}