import { getImageUrl } from "../api"
import { DRONE_TYPE_LABELS, DRONE_STATUS_LABELS } from "../types"
import type { IDrone } from "../types"

interface Props extends IDrone {
    onDelete: (documentId: string) => void
}

export function DroneCard({
    droneName, droneType, droneStatus, naniteUse, height, image, ability, description, documentId, onDelete
}: Props) {
    return (
        <article className="card">
            <div className="card__cover">
                {image ? (
                    <img src={getImageUrl(image.url)} alt={image.alternativeText ?? droneName} />
                ) : (
                    <span>{droneName.charAt(0)}</span>
                )}
                {height && <b className="card__badge">{height} см</b>}
            </div>
            
            <div className="card__body">
                <h3>{droneName}</h3>
                {description && <p className="card__desc">{description}</p>}
                
                <p className="card__meta">Тип: {droneType ? DRONE_TYPE_LABELS[droneType] : "Неизвестно"}</p>
                <p className="card__meta">Статус: {droneStatus ? DRONE_STATUS_LABELS[droneStatus] : "Неизвестно"}</p>
                
                {/* Наниты доступны ТОЛЬКО для Murder */}
                <p className="card__meta">
                    Наниты: {droneType === "Disassembly-drone" && naniteUse ? "Да" : "Нет"}
                </p>

                {/* Вот единственный правильный блок вывода способностей */}
                <div className="chips">
                    {Array.isArray(ability) && ability.map((a) => (
                        <span key={a} className="chip">{a}</span>
                    ))}
                </div>
            </div>
            
            <footer className="card__footer">
                <button className="link-btn" onClick={() => onDelete(documentId)}>
                    Удалить
                </button>
            </footer>
        </article>
    )
}