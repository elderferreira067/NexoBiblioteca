import { useEffect, useState } from 'react'
import { subscribe } from '@/lib/eventBus'
import { Card, CardContent } from '@/components/ui/card'

export default function ActivityPanel() {
  const [activities, setActivities] = useState([])

  // executa quando o componente é carregado
  useEffect(() => {

    // funcao chamada quando uma nova atividade é recebida
    function handleActivity(activity) {
      setActivities((currentActivities) => {
        return [activity, ...currentActivities].slice(0, 5)
      })
    }

    // inscreve o componente para receber novas atividades
    const unsubscribe = subscribe(handleActivity)

    // cancela a inscriçao quando o componente é removido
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