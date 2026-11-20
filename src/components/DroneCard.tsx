import { getImageUrl } from "../api"
import type { IDrone } from "../types"

interface Props extends IDrone 
{
    onDelete: (documentId: string) => void
}

export function DroneCard(
{
    droneName,
    droneType,
    droneStatus,
    naniteUse,
    height,
    image,
    ability,
    description,
    documentId,
    onDelete
}: Props) 
{
    return (
        <article 
        className="card"
        >
            <div 
            className="card__cover"
            >
                {image ? (
                    <img 
                        src={getImageUrl(image.url)} 
                        alt={image.alternativeText ?? droneName} 
                    />
                ) : (
                    <span>
                        {droneName.charAt(0)}
                    </span>
                )}
                {height && <b className="card__badge">{height} см</b>}
            </div>
            <div 
            className="card__body">
                <h3>
                    {droneName}
                </h3>
                {description && <p className="card__desc">{description}</p>}
                
                <p 
                    className="card__meta">Тип: {droneType}
                </p>
                <p 
                    className="card__meta">Статус: {droneStatus}
                </p>
                <p
                    className="card__meta">Наниты: {naniteUse ? "Да" : "Нет"}
                </p>

                <div 
                    className="chips">
                    {ability?.map((a) => (
                        <span 
                            key={a} 
                            className="chip">{a}
                        </span>
                    ))}
                </div>
            </div>

            <footer 
            className="card__footer">
                <button 
                    className="link-btn" 
                    onClick={() => onDelete(documentId)}
                >
                    Удалить
                </button>
            </footer>
        </article>
    )
}