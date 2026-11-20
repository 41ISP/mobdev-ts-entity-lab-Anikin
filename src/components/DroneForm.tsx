import { useState } from "react"
import { useDroneStore } from "../useDroneStore"
import 
{ 
DRONE_TYPES, 
DRONE_STATUSES, 
ABILITIES
} from "../types"
import type 
{ 
IDroneInput,
DroneType, 
DroneStatus 
} from "../types"

// Начальное состояние (как у одноклассников)
const initialForm: IDroneInput = 
{
    droneName: "",
    description: "",
    height: 0,
    droneType: "Worker-drone",
    droneStatus: "active",
    naniteUse: false,
    ability: []
}

export function DroneForm() 
{
    const [form, setForm] = useState<IDroneInput>(initialForm)
    const [localError, setLocalError] = useState<string | null>(null)
    
    const addDrone = useDroneStore((state) => state.addDrone)
    const isLoading = useDroneStore((state) => state.isLoading)

    const onChange = <K extends keyof IDroneInput>(key: K, value: IDroneInput[K]) => 
        {
            setForm(prev => (
            { 
                ...prev, [key]: value 
            }))
        }

    const toggleAbility = (abilityName: string) => 
    {
        const current = form.ability || []
        const newAbilities = current.includes(abilityName)
            ? current.filter(a => a !== abilityName)
            : [...current, abilityName]
        onChange("ability", newAbilities)
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => 
    {
        e.preventDefault()
        setLocalError(null)
        
        try 
        {
            await addDrone(form)
            setForm(initialForm) // Очищаем форму после успеха
        } catch (error: any) {
            setLocalError(error.response?.data?.error?.message ?? "Не удалось создать дрона...")
        }
    }

    return (
        <form className="form" onSubmit={handleSubmit}>
            <h2>Добавить дрона</h2>
            {localError && <p className="error">{localError}</p>}

            <label className="field">
                Кличка / Имя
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
                    onChange={(e) => onChange("droneType", e.target.value as DroneType)}
                >
                    {DRONE_TYPES.map(t => (
                        <option key={t} value={t}>{t}</option>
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
                        <option key={s} value={s}>{s}</option>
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

            <label className="check">
                <input 
                    type="checkbox" 
                    checked={form.naniteUse ?? false} 
                    onChange={(e) => onChange("naniteUse", e.target.checked)} 
                />
                Использует наниты
            </label>

            <button className="btn" type="submit" disabled={isLoading}>
                {isLoading ? "Сохраняем..." : "Добавить"}
            </button>
        </form>
    )
}