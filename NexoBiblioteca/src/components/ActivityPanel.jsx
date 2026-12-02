import { useEffect, useState } from 'react'
import { subscribe } from '@/lib/eventBus'

export default function ActivityPanel() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    const unsubscribe = subscribe((event) => {
      setActivities((current) => [event, ...current].slice(0, 5))
    })

    return unsubscribe
  }, [])

  return (
    <section className="space-y-4">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-500">
          Atualizações
        </p>

        <h2 className="text-xl font-black">
          Atividades recentes
        </h2>
      </div>

      {activities.length === 0 ? (
        <p className="rounded-xl bg-zinc-100 p-5 text-sm text-zinc-500 dark:bg-zinc-900">
          Nenhuma atividade registrada ainda.
        </p>
      ) : (
        <ul className="space-y-3">
          {activities.map((activity, index) => (
            <li
              key={`${activity.id}-${index}`}
              className="rounded-xl border border-zinc-200 p-4 text-sm dark:border-zinc-800"
            >
              <p className="font-semibold">{activity.message}</p>

              <p className="mt-1 text-xs text-zinc-500">
                {activity.time}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}