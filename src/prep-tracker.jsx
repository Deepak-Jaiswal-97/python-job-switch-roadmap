import { useState } from "react";
const weeks = [
    {
        week: 1,
        label: "Week 1",
        theme: "Foundation",
        color: "#4ade80",
        days: "Day 1–7",
        goals: ["Polish resume with impact metrics", "Set up LinkedIn, Naukri, Cutshort", "List 30 target companies", "Start LeetCode — 10 Easy problems"],
        dsa: { topic: "Arrays & Strings", problems: 10, difficulty: "Easy" },
        python: "Revise Python basics — list comprehensions, dicts, sets",
        django: null,
        system: null,
        apply: "Set up profiles only",
        leetcode: ["Two Sum", "Best Time to Buy/Sell Stock", "Contains Duplicate", "Valid Anagram", "Reverse String", "Palindrome Check", "Merge Sorted Array", "Move Zeroes", "Plus One", "Maximum Subarray"],
    },
    {
        week: 2,
        label: "Week 2",
        theme: "Python Deep Dive",
        color: "#34d399",
        days: "Day 8–14",
        goals: ["Finish resume + get peer review", "Apply to 5 companies", "Understand Python internals", "10 more LeetCode Easy/Medium"],
        dsa: { topic: "HashMap & Sliding Window", problems: 10, difficulty: "Easy-Medium" },
        python: "GIL, threading vs multiprocessing, generators, decorators, context managers",
        django: null,
        system: null,
        apply: "Apply to 5 Tier-2 companies (Browserstack, Freshworks, Chargebee)",
        leetcode: ["Group Anagrams", "Top K Frequent", "Longest Substring Without Repeat", "Minimum Window Substring", "Valid Parentheses", "Sliding Window Maximum", "Find All Anagrams", "Longest Consecutive Sequence", "Two Sum II", "3Sum"],
    },
    {
        week: 3,
        label: "Week 3",
        theme: "DSA Ramp Up",
        color: "#2dd4bf",
        days: "Day 15–21",
        goals: ["Start interviewing (early rounds as practice)", "2 DSA problems/day", "Begin system design reading"],
        dsa: { topic: "Linked Lists & Stacks/Queues", problems: 12, difficulty: "Medium" },
        python: "Memory management, mutable vs immutable, *args/**kwargs, metaclasses",
        django: "Django ORM basics — querysets, filter, exclude, annotate",
        system: "Read: How to design a URL Shortener",
        apply: "Apply to 10 more companies. Target: Razorpay, Groww, Zepto",
        leetcode: ["Reverse Linked List", "Merge Two Sorted Lists", "Linked List Cycle", "Remove Nth Node", "LRU Cache", "Min Stack", "Daily Temperatures", "Valid Parentheses", "Decode String", "Flatten Nested Iterator"],

    },
    {
        week: 4,
        label: "Week 4",
        theme: "Trees & Recursion",
        color: "#22d3ee",
        days: "Day 22–28",
        goals: ["Complete 2 full interview loops", "Master tree traversals", "Django ORM optimization"],
        dsa: { topic: "Binary Trees & BST", problems: 12, difficulty: "Medium" },
        python: "Class internals, __dunder__ methods, property decorators, dataclasses",
        django: "select_related vs prefetch_related, N+1 query problem, raw SQL in ORM",
        system: "Design: Rate Limiter (token bucket, sliding window)",
        apply: "Apply to 5 more. Follow up on Week 2–3 applications",
        leetcode: ["Invert Binary Tree", "Max Depth of Tree", "Diameter of Tree", "Path Sum", "Level Order Traversal", "Right Side View", "Lowest Common Ancestor", "Validate BST", "Kth Smallest in BST", "Construct Tree from Preorder/Inorder"],
    },
    {
        week: 5,
        label: "Week 5",
        theme: "Graphs Begin",
        color: "#38bdf8",
        days: "Day 29–35",
        goals: ["Graph theory fundamentals", "Django REST Framework deep dive", "2 mock interviews"],
        dsa: { topic: "Graphs — BFS & DFS", problems: 12, difficulty: "Medium" },
        python: "Async/await, asyncio basics, event loop, aiohttp vs requests",
        django: "DRF — serializers, viewsets, routers, authentication (JWT, session)",
        system: "Design: Notification System (push, email, SMS)",
        apply: "Apply to Cred, Juspay, Setu, Postman",
        leetcode: ["Number of Islands", "Clone Graph", "Course Schedule", "Pacific Atlantic", "Surrounded Regions", "Rotting Oranges", "Word Ladder", "Walls and Gates", "Alien Dictionary", "Network Delay Time"],
    },
    {
        week: 6,
        label: "Week 6",
        theme: "Graphs Advanced + DB",
        color: "#818cf8",
        days: "Day 36–42",
        goals: ["Advanced graphs + union-find", "PostgreSQL indexing mastery", "System design mock"],
        dsa: { topic: "Graphs — Topological Sort, Union Find", problems: 10, difficulty: "Medium-Hard" },
        python: "Profiling Python code, caching with functools.lru_cache, slots",
        django: "Middleware, signals, custom management commands, celery basics",
        system: "Design: Chat Application (WebSockets, message storage, delivery)",
        apply: "Apply to mid-size product companies — Clevertap, Hasura",
        leetcode: ["Redundant Connection", "Number of Connected Components", "Graph Valid Tree", "Reconstruct Itinerary", "Min Cost to Connect Points", "Cheapest Flights K Stops", "Find Critical Edges", "Course Schedule II"],
    },
    {
        week: 7,
        label: "Week 7",
        theme: "Heap & Priority Queue",

        color: "#a78bfa",
        days: "Day 43–49",
        goals: ["Heap problems mastered", "Redis + caching patterns", "3 full interview loops ideally"],
        dsa: { topic: "Heap / Priority Queue", problems: 10, difficulty: "Medium" },
        python: "Testing — pytest, fixtures, mocking, coverage. CI/CD basics",
        django: "Caching — Redis with Django, cache invalidation strategies, cache levels",
        system: "Design: Payment System (idempotency, retries, ledger)",
        apply: "Follow up all pending. Push for final rounds",
        leetcode: ["Kth Largest Element", "Top K Frequent Elements", "Find Median from Stream", "K Closest Points", "Task Scheduler", "Reorganize String", "Merge K Sorted Lists", "Ugly Number II"],
    },
    {
        week: 8,
        label: "Week 8",
        theme: "Dynamic Programming",
        color: "#c084fc",
        days: "Day 50–56",
        goals: ["DP fundamentals — memoization & tabulation", "System design mock #2", "API design deep dive"],
        dsa: { topic: "Dynamic Programming — 1D & 2D", problems: 12, difficulty: "Medium-Hard" },
        python: "Design patterns in Python — factory, singleton, observer, strategy",
        django: "API versioning, pagination, throttling in DRF, OpenAPI/Swagger docs",
        system: "Design: News Feed / Timeline (fan-out on write vs read)",
        apply: "Apply to Tier-1 companies — Amazon, Microsoft, Adobe",
        leetcode: ["Climbing Stairs", "House Robber", "Coin Change", "Longest Increasing Subsequence", "Word Break", "Partition Equal Subset", "Target Sum", "Unique Paths", "Longest Common Subsequence", "Edit Distance"],
    },
    {
        week: 9,
        label: "Week 9",
        theme: "Advanced DP + Mock Interviews",
        color: "#e879f9",
        days: "Day 57–63",
        goals: ["Hard DP problems", "3 mock interviews with peers/Pramp", "Refine system design answers"],
        dsa: { topic: "DP — Intervals, Trees, Strings", problems: 10, difficulty: "Hard" },
        python: "Concurrency deep dive — threading, multiprocessing, concurrent.futures",
        django: "Database migrations best practices, multi-tenancy patterns",
        system: "Design: Distributed Cache (consistent hashing, eviction policies)",
        apply: "Push for Google, Atlassian, Flipkart referrals if possible",
        leetcode: ["Burst Balloons", "Regular Expression Matching", "Interleaving String", "Distinct Subsequences", "Palindrome Partitioning II", "Best Time to Buy/Sell III", "Jump Game II", "Scramble String"],
    },
    {
        week: 10,
        label: "Week 10",
        theme: "Full Mock Sprint",
        color: "#f472b6",
        days: "Day 64–70",
        goals: ["2 full mock interview days (DSA + system design + behavioral)", "Review all weak areas", "Prepare STAR stories for behavioral"],
        dsa: { topic: "Mixed — Revision of all topics", problems: 14, difficulty: "Medium-Hard" },
        python: "Full Python internals revision — compile to cheat sheet",

        django: "Full Django/DRF revision — write out key patterns",
        system: "Revise all 6 designs. Practice talking through them in 45 mins",
        apply: "Final round prep for companies in pipeline",
        leetcode: ["Revisit all Hard problems attempted", "Focus on weak topic from weeks 3–9", "Timed practice — 45 mins per problem"],
    },
    {
        week: 11,
        label: "Week 11",
        theme: "Close Offers",
        color: "#fb923c",
        days: "Day 71–77",
        goals: ["Complete all final rounds", "Collect offers", "Start negotiation conversations"],
        dsa: { topic: "Light revision only — 1 problem/day", problems: 5, difficulty: "Medium" },
        python: "Light revision only",
        django: "Light revision only",
        system: "1 mock system design to stay sharp",
        apply: "Negotiate — use competing offers against each other. Target 30–38L",
        leetcode: ["Stay warm — 1 medium/day, no new hard topics"],
    },
    {
        week: 12,
        label: "Week 12",
        theme: "Decide & Sign",
        color: "#f97316",
        days: "Day 78–90",
        goals: ["Final negotiations complete", "Compare offers holistically (fixed, growth, team, tech)", "Sign best offer before Day 85", "Serve notice at current company"],
        dsa: { topic: "Rest", problems: 0, difficulty: "-" },
        python: "Rest",
        django: "Rest",
        system: "Rest",
        apply: "Done. Sign the offer. You earned it.",
        leetcode: [],
    },
];
const CompanyTargets = () => (
    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 20, marginBottom: 24 }}>
        <h3 style={{ color: "#94a3b8", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", marginBottom: 16, fontFamily: "'Space Mono', monospace" }}>Target Companies by Tier</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            <div style={{ background: "#1e293b", borderRadius: 8, padding: 14 }}>
                <div style={{ color: "#4ade80", fontSize: 11, fontWeight: 700, marginBottom: 8, fontFamily: "'Space Mono', monospace" }}>TIER 1 — 35–50L+</div>
                {["Google", "Microsoft", "Amazon", "Adobe", "Atlassian", "Flipkart"].map(c => (
                    <div key={c} style={{ color: "#cbd5e1", fontSize: 13, padding: "3px 0", fontFamily: "'Space Mono', monospace" }}>→ {c}</div>
                ))}
            </div>
            <div style={{ background: "#1e293b", borderRadius: 8, padding: 14 }}>
                <div style={{ color: "#38bdf8", fontSize: 11, fontWeight: 700, marginBottom: 8, fontFamily: "'Space Mono', monospace" }}>TIER 2 — 28–40L</div>

                {["Razorpay", "Groww", "Zepto", "Cred", "Postman", "Browserstack", "Freshworks", "Chargebee", "Juspay", "Setu"].map(c => (
                    <div key={c} style={{ color: "#cbd5e1", fontSize: 13, padding: "3px 0", fontFamily: "'Space Mono', monospace" }}>→ {c}</div>
                ))}
            </div>
        </div>
    </div>
);
const ProgressBar = ({ value, max, color }) => (
    <div style={{ background: "#1e293b", borderRadius: 99, height: 6, overflow: "hidden", marginTop: 6 }}>
        <div style={{ width: `${(value / max) * 100}%`, background: color, height: "100%", borderRadius: 99, transition: "width 0.4s ease" }} />
    </div>
);
export default function PrepTracker() {
    const [selected, setSelected] = useState(0);
    const [checked, setChecked] = useState({});
    const toggle = (wk, idx) => {
        const key = `${wk}-${idx}`;
        setChecked(prev => ({ ...prev, [key]: !prev[key] }));
    };
    const weekProgress = (wk) => {
        const w = weeks[wk];
        const total = w.goals.length;
        const done = w.goals.filter((_, i) => checked[`${wk}-${i}`]).length;
        return { done, total };
    };
    const totalDone = weeks.reduce((acc, _, i) => acc + weekProgress(i).done, 0);
    const totalGoals = weeks.reduce((acc, _, i) => acc + weekProgress(i).total, 0);
    const w = weeks[selected];
    const prog = weekProgress(selected);
    return (
        <div style={{
            minHeight: "100vh",
            background: "#020817",
            fontFamily: "'Space Mono', monospace",
            padding: "24px 16px",
            color: "#e2e8f0"
        }}>
            <style>{`
@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Syne:wght@700;800&display=swap');
::-webkit-scrollbar { width: 4px; }

::-webkit-scrollbar-track { background: #0f172a; }
::-webkit-scrollbar-thumb { background: #334155; border-radius: 4px; }
.week-btn:hover { transform: translateY(-1px); }
.goal-item:hover { background: #1e293b !important; }
`}</style>
            <div style={{ maxWidth: 760, margin: "0 auto" }}>
                {/* Header */}
                <div style={{ marginBottom: 28, borderBottom: "1px solid #1e293b", paddingBottom: 20 }}>
                    <div style={{ fontSize: 11, color: "#4ade80", letterSpacing: 4, textTransform: "uppercase", marginBottom: 8 }}>Python Backend SWE</div>
                    <h1 style={{ fontSize: 28, fontFamily: "'Syne', sans-serif", fontWeight: 800, margin: 0, background: "linear-gradient(90deg, #fff 0%, #94a3b8 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                        90-Day Interview Prep
                    </h1>
                    <div style={{ marginTop: 14 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                            <span style={{ fontSize: 11, color: "#64748b" }}>Overall Progress</span>
                            <span style={{ fontSize: 11, color: "#4ade80" }}>{totalDone}/{totalGoals} goals</span>
                        </div>
                        <ProgressBar value={totalDone} max={totalGoals} color="#4ade80" />
                    </div>
                </div>
                {/* Week Pills */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
                    {weeks.map((w, i) => {
                        const p = weekProgress(i);
                        const complete = p.done === p.total;
                        return (
                            <button
                                key={i}
                                className="week-btn"
                                onClick={() => setSelected(i)}
                                style={{
                                    background: selected === i ? w.color : complete ? "#14532d" : "#0f172a",
                                    border: `1px solid ${selected === i ? w.color : complete ? "#166534" : "#1e293b"}`,
                                    color: selected === i ? "#000" : complete ? "#4ade80" : "#94a3b8",
                                    borderRadius: 8,
                                    padding: "7px 12px",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    cursor: "pointer",
                                    transition: "all 0.2s",
                                    fontFamily: "'Space Mono', monospace",
                                }}
                            >
                                W{i + 1}

                                {complete && " ✓"}
                            </button>
                        );
                    })}
                </div>
                {/* Week Header */}
                <div style={{ background: "#0f172a", border: `1px solid ${w.color}33`, borderRadius: 12, padding: 20, marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 8 }}>
                        <div>
                            <div style={{ fontSize: 11, color: w.color, letterSpacing: 3, textTransform: "uppercase" }}>{w.days}</div>
                            <h2 style={{ fontSize: 22, fontFamily: "'Syne', sans-serif", fontWeight: 800, margin: "4px 0 0", color: "#f8fafc" }}>
                                {w.label}: {w.theme}
                            </h2>
                        </div>
                        <div style={{ textAlign: "right" }}>
                            <div style={{ fontSize: 11, color: "#64748b" }}>Week Progress</div>
                            <div style={{ fontSize: 20, fontWeight: 700, color: w.color }}>{prog.done}/{prog.total}</div>
                        </div>
                    </div>
                    <ProgressBar value={prog.done} max={prog.total} color={w.color} />
                </div>
                {/* Goals Checklist */}
                <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 20, marginBottom: 16 }}>
                    <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 3, textTransform: "uppercase", marginBottom: 14 }}>Weekly Goals</div>
                    {w.goals.map((g, i) => {
                        const key = `${selected}-${i}`;
                        const done = checked[key];
                        return (
                            <div
                                key={i}
                                className="goal-item"
                                onClick={() => toggle(selected, i)}
                                style={{
                                    display: "flex", alignItems: "flex-start", gap: 12, padding: "10px 8px",
                                    borderRadius: 8, cursor: "pointer", transition: "background 0.15s",
                                    background: done ? "#052e16" : "transparent",
                                    marginBottom: 4
                                }}
                            >
                                <div style={{
                                    width: 18, height: 18, borderRadius: 4, flexShrink: 0, marginTop: 1,
                                    background: done ? w.color : "transparent",
                                    border: `2px solid ${done ? w.color : "#334155"}`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    transition: "all 0.2s"

                                }}>
                                    {done && <span style={{ fontSize: 11, color: "#000", fontWeight: 700 }}>✓</span>}
                                </div>
                                <span style={{ fontSize: 13, color: done ? "#4ade80" : "#cbd5e1", textDecoration: done ? "line-through" : "none", lineHeight: 1.5 }}>
                                    {g}
                                </span>
                            </div>
                        );
                    })}
                </div>
                {/* DSA + LeetCode */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 16 }}>
                        <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>DSA Focus</div>
                        <div style={{ color: w.color, fontSize: 14, fontWeight: 700, marginBottom: 4 }}>{w.dsa.topic}</div>
                        <div style={{ color: "#64748b", fontSize: 12 }}>{w.dsa.problems} problems · {w.dsa.difficulty}</div>
                    </div>
                    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 16 }}>
                        <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>Apply This Week</div>
                        <div style={{ color: "#e2e8f0", fontSize: 12, lineHeight: 1.6 }}>{w.apply}</div>
                    </div>
                </div>
                {/* Python / Django / System Design */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr", gap: 12, marginBottom: 12 }}>
                    {w.python && (
                        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 16 }}>
                            <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Python Focus</div>
                            <div style={{ color: "#e2e8f0", fontSize: 13, lineHeight: 1.7 }}>{w.python}</div>
                        </div>
                    )}
                    {w.django && (
                        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 16 }}>
                            <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>Django / DRF Focus</div>
                            <div style={{ color: "#e2e8f0", fontSize: 13, lineHeight: 1.7 }}>{w.django}</div>
                        </div>
                    )}
                    {w.system && (
                        <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 16 }}>
                            <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>System Design</div>
                            <div style={{ color: "#e2e8f0", fontSize: 13, lineHeight: 1.7 }}>{w.system}</div>
                        </div>
                    )}
                </div>
                {/* LeetCode Problems */}

                {w.leetcode && w.leetcode.length > 0 && (
                    <div style={{ background: "#0f172a", border: "1px solid #1e293b", borderRadius: 12, padding: 16, marginBottom: 16 }}>
                        <div style={{ fontSize: 11, color: "#64748b", letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>LeetCode Problems</div>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                            {w.leetcode.map((p, i) => (
                                <span key={i} style={{ background: "#1e293b", color: "#94a3b8", fontSize: 11, padding: "5px 10px", borderRadius: 6, border: "1px solid #334155" }}>
                                    {p}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
                {/* Companies */}
                <CompanyTargets />
                {/* Footer */}
                <div style={{ textAlign: "center", color: "#334155", fontSize: 11, paddingTop: 8 }}>
                    Target: 30–38 LPA · Python Backend · 90 Days
                </div>
            </div>
        </div>
    );
}