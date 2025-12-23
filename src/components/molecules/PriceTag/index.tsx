import { Text } from "../../atoms";

export const PriceTag = ({ price }: { price: number }) => (
  <Text className="font-bold text-lg">
    {price?.toLocaleString()} تومان / شب
  </Text>
);
