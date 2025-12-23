type AdminTab = "rooms" | "passengers" | "add-room";

interface AdminTabsProps {
  activeTab: AdminTab;
  onChange: (tab: AdminTab) => void;
}

export const AdminTabs = ({ activeTab, onChange }: AdminTabsProps) => {
  const tabClass = (tab: AdminTab) =>
    `px-4 py-2 rounded cursor-pointer ${
      activeTab === tab
        ? "bg-blue-600 text-white"
        : "bg-gray-100"
    }`;

  return (
    <div className="flex gap-3 mb-6">
      <button
        className={tabClass("rooms")}
        onClick={() => onChange("rooms")}
      >
        لیست اتاق‌ها
      </button>

      <button
        className={tabClass("passengers")}
        onClick={() => onChange("passengers")}
      >
        لیست مسافران
      </button>

      <button
        className={tabClass("add-room")}
        onClick={() => onChange("add-room")}
      >
        افزودن اتاق
      </button>
    </div>
  );
};
