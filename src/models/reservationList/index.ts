export interface IReservationInputModel {
  id: number;
  roomId: number;
  name: string;
  email: string;
  checkIn: string;
  checkOut: string;
  status: "reserved",
}