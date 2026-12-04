
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Upload } from "lucide-react";
import SiteSidebar from "@/components/SiteSidebar";
import ProgressionCharts from "@/components/ProgressionCharts";

type Race = {
    id: number;
    track_name: string;
    score: string;
    finish_time_ms: number;
    created_at: string;
};

function formatRaceTime(ms: number) {
    const minutes = Math.floor(ms / 60000);
    const seconds = ((ms % 60000) / 1000).toFixed(3);

    return `${minutes}:${seconds.padStart(6, "0")}`;
}

export default function ProgressionPage() {
    const [races, setRaces] = useState<Race[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function loadRaces() {
            try {
                const response = await fetch("/api/race-history");

                if (!response.ok) {
                    throw new Error("Unable to load race history.");
                }

                const data = await response.json();
                setRaces(data.races);
            } catch {
                setError("Unable to load race history.");
            } finally {
                setLoading(false);
            }
        }

        loadRaces();
    }, []);

    const scores = races.map(race => Number(race.score));

    const bestScore = scores.length
        ? Math.max(...scores)
        : 0;

    const averageScore = scores.length
        ? scores.reduce((sum, score) => sum + score, 0) / scores.length
        : 0;

    const improvement = scores.length > 1
        ? scores[scores.length - 1] - scores[0]
        : 0;

    const bestTime = races.length
        ? Math.min(...races.map(race => race.finish_time_ms))
        : 0;

    const statistics = [
        { label: "TOTAL RACES", value: races.length },
        { label: "BEST SCORE", value: `${bestScore}/100` },
        { label: "AVERAGE SCORE", value: averageScore.toFixed(1) },
        {
            label: "SCORE IMPROVEMENT",
            value: `${improvement > 0 ? "+" : ""}${improvement.toFixed(1)} pts`
        },
        {
            label: "BEST RACE TIME",
            value: races.length ? formatRaceTime(bestTime) : "—"
        }
    ];

    return (
        <div className="app-shell">
            <SiteSidebar active="progression" />

            <main className="main-content">
                <header className="topbar">
                    <div className="crumb">
                        <span>WORKSPACE</span>
                        <span className="crumb-slash">/</span>
                        <b>Skill progression</b>
                    </div>

                    <Link className="upload-top" href="/upload">
                        <Upload size={14} /> New analysis
                    </Link>
                </header>

                <div className="content-wrap">
                    <div className="page-kicker">
                        PERSONAL PERFORMANCE
                    </div>

                    <h1 className="standalone-title">
                        Skill progression
                    </h1>

                    <p className="standalone-subtitle">
                        Track your race performance and improvement over time.
                    </p>

                    {loading ? (
                        <p>Loading race history...</p>
                    ) : error ? (
                        <p className="error-text">{error}</p>
                    ) : races.length === 0 ? (
                        <div className="panel" style={{ padding: 24 }}>
                            <h2>No races analyzed yet</h2>

                            <p>
                                Upload your first race to start tracking your progress.
                            </p>

                            <Link className="primary-button" href="/upload">
                                Upload a race
                            </Link>
                        </div>
                    ) : (
                        <>
                            <div style={{
                                display: "grid",
                                gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
                                gap: 16,
                                marginBottom: 24
                            }}>
                                {statistics.map(stat => (
                                    <div
                                        key={stat.label}
                                        className="panel"
                                        style={{ padding: 20 }}
                                    >
                                        <div className="section-kicker">
                                            {stat.label}
                                        </div>

                                        <h2 style={{ marginTop: 12 }}>
                                            {stat.value}
                                        </h2>
                                    </div>
                                ))}
                            </div>

                            <ProgressionCharts races={races} />

                            <section
                                className="panel"
                                style={{ padding: 24 }}
                            >
                                <h2>Race history</h2>

                                <div style={{ overflowX: "auto" }}>
                                    <table style={{
                                        width: "100%",
                                        borderCollapse: "collapse",
                                        textAlign: "left",
                                        marginTop: 20
                                    }}>
                                        <thead>
                                            <tr>
                                                <th style={{ padding: 12 }}>Track</th>
                                                <th style={{ padding: 12 }}>Score</th>
                                                <th style={{ padding: 12 }}>Finish time</th>
                                                <th style={{ padding: 12 }}>Date</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            {[...races].reverse().map(race => (
                                                <tr key={race.id}>
                                                    <td style={{ padding: 12 }}>
                                                        {race.track_name}
                                                    </td>

                                                    <td style={{ padding: 12 }}>
                                                        {Number(race.score)}/100
                                                    </td>

                                                    <td style={{ padding: 12 }}>
                                                        {formatRaceTime(race.finish_time_ms)}
                                                    </td>

                                                    <td style={{ padding: 12 }}>
                                                        {new Date(race.created_at).toLocaleDateString()}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </section>
                        </>
                    )}
                </div>
            </main>
        </div>
    );
}
