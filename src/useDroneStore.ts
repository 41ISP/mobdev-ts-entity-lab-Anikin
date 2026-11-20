import { create } from "zustand"
import { api } from "./api"
import type { IDrone, IDroneInput } from "./types"
import axios from "axios"

interface IDroneStore {
    drones: IDrone[]
    isLoading: boolean
    error: string | null
    getDrones: () => Promise<void>
    addDrone: (data: IDroneInput) => Promise<void>
    removeDrone: (documentId: string) => Promise<void>
}

export const useDroneStore = create<IDroneStore>((set, get) => ({
    drones: [],
    isLoading: false,
    error: null,

    getDrones: async () => {
        set({ isLoading: true, error: null })
        try 
        {
            const res = await api.getDrones()
            set({ drones: res })
        } catch (error) 
        {
            let msg = "Ошибка загрузки"
            if (axios.isAxiosError(error)) {
                msg = error.response?.data?.error?.message || msg
            }
            set({ error: msg })
        } finally 
        {
            set({ isLoading: false })
        }
    },

    addDrone: async (data: IDroneInput) => {
        set({ isLoading: true, error: null })
        try {
            await api.createDrone(data)
            await get().getDrones() 
        } catch (error: any) {
            const msg = error.response?.data?.error?.message || "Ошибка создания"
            set({ error: msg })
            throw error
        } finally {
            set({ isLoading: false })
        }
    },

    removeDrone: async (documentId: string) => {
        set({ isLoading: true, error: null })
        try 
        {
            await api.deleteDrone(documentId)
            await get().getDrones() 
        } catch (error: any) {
            const msg = error.response?.data?.error?.message || "Ошибка удаления"
            set({ error: msg })
        } finally 
        {
            set({ isLoading: false })
        }
    }
}))