import { useEffect, useState } from 'react'
import { subscribe } from '@/lib/eventBus'
import { Card, CardContent } from '@/components/ui/card'

export default function ActivityPanel() {
  const [activities, setActivities] = useState([])

  useEffect(() => {
    function handleActivity(activity) {
      setActivities((currentActivities) => {
        return [activity, ...currentActivities].slice(0, 5)
      })
    }

    const unsubscribe = subscribe(handleActivity)

    return () => {
      unsubscribe()
    }
  }, [])

  return (
    <Card>
      <CardContent className="space-y-4">
        <h2 className="text-lg font-bold">
          Atividades recentes
        </h2>

        {activities.length === 0 ? (
          <p className="text-sm text-zinc-500">
            Nenhuma atividade registrada ainda.
          </p>
        ) : (
          activities.map((activity) => (
            <div key={activity.id} className="border-b pb-3">
              <p className="text-sm">{activity.message}</p>
              <p className="text-xs text-zinc-500">{activity.time}</p>
            </div>
          ))
        )}
      </CardContent>
    </Card>
  )
}