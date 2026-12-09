let listeners = []

export function subscribe(callback) {
  listeners.push(callback)

  return function unsubscribe() {
    listeners = listeners.filter((listener) => listener !== callback)
  }
}

export function emit(activity) {
  listeners.forEach((callback) => {
    callback(activity)
  })
}