import { flowchart } from '@mermaid-js/diagram-flowchart'
import mermaid from 'mermaid/slim'

await mermaid.registerPlugins([flowchart])

export default mermaid
