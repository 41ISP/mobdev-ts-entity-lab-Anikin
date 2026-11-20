import { useEffect } from "react"
import { DroneCard } from "./components/DroneCard"
import { DroneForm } from "./components/DroneForm"
import { useDroneStore } from "./useDroneStore"
import "./App.css"

export default function App() {
    const 
    { 
        drones, isLoading, error, getDrones, removeDrone 
    } = useDroneStore()

    useEffect(() => 
    {
        getDrones()
    }, [])

    return (
        <div 
        className="layout"
        >
            <header 
            className="top"
            >
                <h1>
                    База дронов
                </h1>
                <span 
                className="pill">{drones.length} шт.
                </span>
            </header>

            <aside>
                <DroneForm />
            </aside>

            <main>
                {
                    isLoading && drones.length === 0 && 
                    <p 
                    className="hint">Загрузка…
                    </p>
                }
                {
                    error && 
                    <p 
                        className="error">Ошибка: {error}
                    </p>}
                
                {!isLoading && !error && drones.length === 0 && (
                    <p 
                        className="hint">Дронов пока нет. Добавьте первого!
                    </p>
                )}

                <div 
                    className="grid">
                    {drones.map(drone => (
                        <DroneCard 
                            key={drone.documentId} 
                            {...drone} 
                            onDelete={removeDrone} 
                        />
                    ))}
                </div>
            </main>
        </div>
    )
}