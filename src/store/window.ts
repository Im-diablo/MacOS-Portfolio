import { INITIAL_Z_INDEX, WINDOW_CONFIG } from "#constants/index";
import { create } from "zustand";
import { immer } from "zustand/middleware/immer";

const useWindowStore = create(immer((set) => ({
    windows: WINDOW_CONFIG,
    nextZIndex: INITIAL_Z_INDEX + 1,

    openWindow: (windowKey: any, data = null) => set((state: any) => {
        const win = state.windows[windowKey];
         if(!win) return;
        win.isOpen = true;
        win.zIndex = state.nextZIndex++;
        win.data = data ?? win.data;
    }),

     closeWindow: (windowKey: any) => 
        set((state: any) => {
            const win = state.windows[windowKey];
            if(!win) return;
            win.isOpen = false;
            win.zIndex = INITIAL_Z_INDEX;
            win.data = null;  
    }),

     focusWindow: (windowKey: any) => set((state: any) => {
        const win = state.windows[windowKey];
         if(!win) return;
        win.zIndex = state.nextZIndex++; 
    }),

    minimizeWindow: (windowKey: any) => set((state: any) => {
        const win = state.windows[windowKey];
        if(!win) return;
        if(win.isMaximized) {
            win.isMaximized = false;
        }
    }),

    maximizeWindow: (windowKey: any) => set((state: any) => {
        const win = state.windows[windowKey];
        if(!win) return;
        win.isMaximized = !win.isMaximized;
        win.zIndex = state.nextZIndex++;
    }),

})));

export default useWindowStore;