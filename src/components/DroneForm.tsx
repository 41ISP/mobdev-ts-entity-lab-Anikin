import { useState, type FormEvent, type ChangeEvent } from "react"
import { useDroneStore } from "../useDroneStore"
import { 
    DRONE_TYPES, 
    DRONE_STATUSES, 
    ABILITIES,
    DRONE_TYPE_LABELS,
    DRONE_STATUS_LABELS 
} from "../types"
import type { 
    IDroneInput,
    DroneType, 
    DroneStatus,
    Ability // <-- 1. ДОБАВИЛИ ИМПОРТ ТИПА ABILITY
} from "../types"

const initialForm: IDroneInput = {
    droneName: "",
    description: "",
    height: 0,
    droneType: "Worker-drone",
    droneStatus: "active",
    naniteUse: false,
    ability: []
}

export function DroneForm() {
    const [form, setForm] = useState<IDroneInput>(initialForm)
    const [localError, setLocalError] = useState<string | null>(null)
    
    const addDrone = useDroneStore((state) => state.addDrone)
    const isLoading = useDroneStore((state) => state.isLoading)

    const onChange = <K extends keyof IDroneInput>(key: K, value: IDroneInput[K]) => {
        setForm(prev => ({ ...prev, [key]: value }))
    }

    const handleDroneTypeChange = (e: ChangeEvent<HTMLSelectElement>) => {
        const newType = e.target.value as DroneType
        onChange("droneType", newType)
        
        if (newType !== "Disassembly-drone") {
            onChange("naniteUse", false)
        }
    }

    // 2. ИЗМЕНИЛИ ТИП С string НА Ability
    const toggleAbility = (abilityName: Ability) => {
        const current = form.ability || []
        const newAbilities = current.includes(abilityName)
            ? current.filter(a => a !== abilityName)
            : [...current, abilityName]
        // Каст as IDroneInput["ability"] теперь можно даже убрать, TS сам поймет
        onChange("ability", newAbilities) 
    }

    const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        setLocalError(null)
        
        try {
            await addDrone(form)
            setForm(initialForm)
        } catch (error: any) {
            setLocalError(error.response?.data?.error?.message ?? "Не удалось создать дрона...")
        }
    }

    const isMurderDrone = form.droneType === "Disassembly-drone"

    return (
        <form className="form" onSubmit={handleSubmit}>
            <h2>Добавить дрона</h2>
            {localError && <p className="error">{localError}</p>}

            <label className="field">
                Наименование модели
                <input 
                    type="text" 
                    required 
                    value={form.droneName} 
                    onChange={(e) => onChange("droneName", e.target.value)} 
                />
            </label>

            <label className="field">
                Описание
                <textarea 
                    rows={3} 
                    value={form.description ?? ""} 
                    onChange={(e) => onChange("description", e.target.value)} 
                />
            </label>

            <label className="field">
                Рост, см
                <input 
                    type="number" 
                    min={0} 
                    step={1} 
                    value={form.height ?? 0} 
                    onChange={(e) => onChange("height", Number(e.target.value))} 
                />
            </label>

            <label className="field">
                Тип дрона
                <select 
                    value={form.droneType ?? ""} 
                    onChange={handleDroneTypeChange}
                >
                    {DRONE_TYPES.map(t => (
                        <option key={t} value={t}>{DRONE_TYPE_LABELS[t]}</option>
                    ))}
                </select>
            </label>

            <label className="field">
                Статус
                <select 
                    value={form.droneStatus ?? ""} 
                    onChange={(e) => onChange("droneStatus", e.target.value as DroneStatus)}
                >
                    {DRONE_STATUSES.map(s => (
                        <option key={s} value={s}>{DRONE_STATUS_LABELS[s]}</option>
                    ))}
                </select>
            </label>

            <fieldset>
                <legend>Способности</legend>
                {ABILITIES.map(a => (
                    <label key={a} className="check">
                        <input 
                            type="checkbox" 
                            checked={form.ability?.includes(a) ?? false} 
                            onChange={() => toggleAbility(a)} 
                        />
                        {a}
                    </label>
                ))}
            </fieldset>

            <label 
                className="check" 
                style={{ opacity: isMurderDrone ? 1 : 0.5, cursor: isMurderDrone ? "pointer" : "not-allowed" }}
            >
                <input 
                    type="checkbox" 
                    checked={form.naniteUse ?? false} 
                    onChange={(e) => onChange("naniteUse", e.target.checked)} 
                    disabled={!isMurderDrone}
                />
                Использует наниты
            </label>

            <button className="btn" type="submit" disabled={isLoading}>
                {isLoading ? "Сохраняем..." : "Добавить"}
            </button>
        </form>
    )
}