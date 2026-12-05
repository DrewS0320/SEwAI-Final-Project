import pool from "@/lib/db";

type RaceResult = {
    track: string;
    resultStatus: string;
    score: number | null;
    finalTimeSeconds: number | null;
};

export async function saveRaceResult(
    userId: number,
    result: RaceResult
): Promise<boolean> {

    if (
        result.resultStatus !== "scored" ||
        result.score === null ||
        !Number.isFinite(result.score) ||
        result.score < 0 ||
        result.score > 100 ||
        result.finalTimeSeconds === null ||
        !Number.isFinite(result.finalTimeSeconds)
    ) {
        return false;
    }

    const finishTimeMs = Math.round(
        result.finalTimeSeconds * 1000
    );

    if (finishTimeMs <= 0 || finishTimeMs > 2147483647) {
        return false;
    }

    await pool.query(
        `INSERT INTO race_results
        (user_id, track_name, score, finish_time_ms, analysis_data)
        VALUES ($1, $2, $3, $4, $5)`,
        [
            userId,
            result.track,
            result.score,
            finishTimeMs,
            JSON.stringify(result)
        ]
    );

    return true;
}