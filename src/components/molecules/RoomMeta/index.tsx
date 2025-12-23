import { Text } from "../../atoms";

export const RoomMeta = ({ capacity }: { capacity: number }) => (
  <Text className="text-sm text-gray-500">
    ظرفیت: {capacity} نفر
  </Text>
);
