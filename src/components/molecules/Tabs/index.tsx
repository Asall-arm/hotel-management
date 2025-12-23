type Tab = "list" | "reserve";

interface ITabsPropsModel {
  activeTab: Tab;
  onChange: (tab: Tab) => void;
}

export const Tabs = ({ activeTab, onChange }: ITabsPropsModel) => {
  return (
    <div className="flex gap-2 p-1 bg-gray-100 rounded-xl mb-8 w-fit">
      {(["list", "reserve"] as const).map((tab) => (
        <button
          key={tab}
          className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
            activeTab === tab
              ? "bg-white text-blue-600 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
          onClick={() => onChange(tab)}
        >
          {tab === "list" ? "لیست اتاق‌ها" : "رزرو اتاق"}
        </button>
      ))}
    </div>
  );
};