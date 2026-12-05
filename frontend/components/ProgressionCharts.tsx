
"use client";

import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from "recharts";

type Race = {
    id: number;
    track_name: string;
    score: string;
    finish_time_ms: number;
    created_at: string;
};

export default function ProgressionCharts({ races }: { races: Race[] }) {
    const chartData = races.map((race, index) => ({
        race: index + 1,
        date: new Date(race.created_at).toLocaleDateString(),
        score: Number(race.score),
        time: race.finish_time_ms / 1000
    }));

    return (
        <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))",
            gap: 16,
            marginBottom: 24
        }}>
            <section className="panel" style={{ padding: 24 }}>
                <div className="section-kicker">PERFORMANCE</div>
                <h2>Score progression</h2>
                <p style={{ opacity: 0.7, marginBottom: 20 }}>
                    Track your performance score over time.
                </p>

                <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={chartData}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#334155"
                            opacity={0.4}
                        />

                        <XAxis
                            dataKey="date"
                            stroke="#94a3b8"
                            tick={{ fontSize: 11 }}
                        />

                        <YAxis
                            domain={[0, 100]}
                            stroke="#94a3b8"
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#111827",
                                border: "1px solid #334155",
                                borderRadius: 8,
                                color: "#ffffff"
                            }}
                        />

                        <Line
                            type="linear"
                            dataKey="score"
                            name="Performance score"
                            stroke="#38bdf8"
                            strokeWidth={3}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </section>

            <section className="panel" style={{ padding: 24 }}>
                <div className="section-kicker">RACING SPEED</div>
                <h2>Race time progression</h2>
                <p style={{ opacity: 0.7, marginBottom: 20 }}>
                    Track your race completion time in seconds.
                </p>

                <ResponsiveContainer width="100%" height={260}>
                    <LineChart data={chartData}>
                        <CartesianGrid
                            strokeDasharray="3 3"
                            stroke="#334155"
                            opacity={0.4}
                        />

                        <XAxis
                            dataKey="date"
                            stroke="#94a3b8"
                            tick={{ fontSize: 11 }}
                        />

                        <YAxis
                            domain={["auto", "auto"]}
                            stroke="#94a3b8"
                            unit="s"
                        />

                        <Tooltip
                            contentStyle={{
                                backgroundColor: "#111827",
                                border: "1px solid #334155",
                                borderRadius: 8,
                                color: "#ffffff"
                            }}
                        />

                        <Line
                            type="linear"
                            dataKey="time"
                            name="Race time (seconds)"
                            stroke="#22c55e"
                            strokeWidth={3}
                            dot={{ r: 4 }}
                            activeDot={{ r: 6 }}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </section>
        </div>
    );
}
