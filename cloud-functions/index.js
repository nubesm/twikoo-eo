/** Makers 按源码识别路由方法，必须显式声明 onRequest，不能仅 re-export。 */
import { createHandler } from '../dist/twikoo.js'

let handleRequest

export function onRequest (context) {
  handleRequest ??= createHandler()
  return handleRequest(context)
}
