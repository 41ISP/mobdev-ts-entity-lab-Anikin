import axios from "axios"
import type { IDrone, IDroneInput, IStrapiResponse } from "./types"

const API_URL = import.meta.env.VITE_API_URL
const API_KEY = import.meta.env.VITE_API_KEY

export const apiInstance = axios.create({
    baseURL: `${API_URL}/api`,
    headers: {
        Authorization: `Bearer ${API_KEY}`,
    },
})

export const getImageUrl = (url: string) => `${API_URL}${url}`

export const api = {
    getDrones: async () => {
        // БЫЛО: "/drones?populate=*"
        // СТАЛО: "/robots?populate=*"
        const res = await apiInstance.get<IStrapiResponse<IDrone[]>>("/robots?populate=*")
        return res.data.data
    },
    createDrone: async (data: IDroneInput) => {
        // БЫЛО: "/drones"
        // СТАЛО: "/robots"
        const res = await apiInstance.post<IStrapiResponse<IDrone>>("/robots", { data })
        return res.data.data
    },
    deleteDrone: async (documentId: string) => {
        // БЫЛО: `/drones/${documentId}`
        // СТАЛО: `/robots/${documentId}`
        await apiInstance.delete(`/robots/${documentId}`)
    },
}