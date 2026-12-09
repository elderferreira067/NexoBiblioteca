let listeners = []

// inscreve uma função para receber novas atividades 
export function subscribe(callback) {
  listeners.push(callback)

// retorna uma função para cancelar a inscrição 
  return function unsubscribe() {
    listeners = listeners.filter((listener) => listener !== callback)
  }
}

// envia uma atividade para todos os componentes inscritos
export function emit(activity) { //emit envia a atividade
  listeners.forEach((callback) => {
    callback(activity) //callback é a função que será executada quando chegar uma atividade
  })
}

// eventBus permite a comunicação de eventos entre componentes+-