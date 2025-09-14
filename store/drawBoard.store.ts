import { DrawingState,Path } from "@/types/types";
import { create } from "zustand";




export const useDrawingStore = create<DrawingState>((set, get) => ({
    isCanvasDisplayed: false,
    isShowCanvasFromCommentCard: false,
    paths: [],
    currentPath: "",
    selectedColor: "red",
    setCanvasDisplayed: (displayed) => set({ isCanvasDisplayed: displayed }),
    setIsShowCanvasFromCommentCard: (show:boolean) => set({ isShowCanvasFromCommentCard: show }),   
    setColor: (c) => set({ selectedColor: c }),
    addPoint: (x, y) =>
        set((state) => ({
            currentPath:
                state.currentPath === ""
                    ? `M${x} ${y}`
                    : state.currentPath + ` L${x} ${y}`,
        })),
    endPath: () => {
        const { currentPath, selectedColor, paths } = get();
        if (currentPath) {
            set({
                paths: [...paths, { color: selectedColor, points: currentPath }],
                currentPath: "",
            });
        }
    },
    reset: () => set({ paths: [], currentPath: "" }),
    setPaths: (newPaths: Path[]) => set({ paths: newPaths }),
}));
