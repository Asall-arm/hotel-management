import { Badge } from "../../atoms/Badge";

export const StatusBadge = ({ status }: { status: string }) => (
  <Badge
    label={status === "available" ? "خالی" : "رزرو شده"}
    variant={status === "available" ? "success" : "danger"}
  />
);
