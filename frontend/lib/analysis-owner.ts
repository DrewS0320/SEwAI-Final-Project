import { readFile } from 'node:fs/promises'
import path from 'node:path'

export async function isAnalysisOwner(
    id: string,
    userId: number
): Promise<boolean> {
    if (!/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(id)) {
        return false
    }

    try {
        const file = path.resolve(
            process.cwd(),
            '..',
            'video-analysis',
            'results',
            'uploads',
            id,
            'owner.json'
        )

        const owner = JSON.parse(await readFile(file, 'utf8'))

        return owner.userId === userId
    } catch {
        return false
    }
}