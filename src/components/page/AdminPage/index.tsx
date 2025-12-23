import { useState } from "react";
import { AdminTabs } from "../../molecules/AdminTabs";
import { RoomsListAdmin } from "../../organisms/RoomsListAdmin";
import { AdminReservation } from "../../organisms/AdminReservation";
import { AddRoomForm } from "../../organisms/AddRoomForm";

export const AdminPage = () => {
  const [activeTab, setActiveTab] = useState<
    "rooms" | "passengers" | "add-room"
  >("rooms");

  return (
    <section className="p-6">
      <h1 className="text-2xl font-bold mb-4">پنل مدیریت</h1>

      <AdminTabs
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {activeTab === "rooms" && <RoomsListAdmin />}
      {activeTab === "passengers" && <AdminReservation />}
      {activeTab === "add-room" && <AddRoomForm />}
    </section>
  );
};

