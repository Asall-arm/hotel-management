// import { create } from "zustand";
// import { devtools } from "zustand/middleware";

// type ActionStepType = "folder" | "items" | "none";

// type FolderManagementState = {
//   actionStep: ActionStepType;
//   folderIsLoading?: boolean;
//   updateActionStep: (actionStep: ActionStepType) => void;
// };

// export const useFolderManagerStore = create<FolderManagementState>()(
//   devtools((set) => ({
//     actionStep: "folder",
//     folderIsLoading: true,
//     updateActionStep: (actionStep) => set({ actionStep }),
//   }))
// );
