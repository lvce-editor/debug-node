import { WebWorkerRpcClient } from '@lvce-editor/rpc'
import { commandMap } from './parts/Main/Main.js'

export { commandMap } from './parts/Main/Main.js'

const main = async () => {
  globalThis.rpc = await WebWorkerRpcClient.create({ commandMap })
}

main()
