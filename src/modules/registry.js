import { OrRrPage } from './or-rr/OrRrPage.jsx'
import { initialState as orRrInitial } from './or-rr/math.js'

export const modules = [
  {
    id: 'or-rr',
    title: 'OR与RR',
    icon: 'curve',
    Page: OrRrPage,
    initial: orRrInitial,
  },
]

export function findModule(id) {
  return modules.find((mod) => mod.id === id) ?? modules[0]
}
