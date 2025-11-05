import React, { useState, useEffect } from 'react';
import { Github, Code, Wrench, Zap, TrendingUp, Calendar } from 'lucide-react';

const BuildBot = () => {
    const [botLevel, setBotLevel] = useState(1);
    const [xp, setXp] = useState(0);
    const [stats, setStats] = useState({
        commits: 0,
        projects: 0,
        languages: new Set(['JavaScript']),
        streak: 0,
        totalHours: 0
    });
    const [recentActivity, setRecentActivity] = useState([]);
    const [showAddActivity, setShowAddActivity] = useState(false);

    // XP thresholds for leveling up
    const getXpForLevel = (level) => level * 100;
    const xpNeeded = getXpForLevel(botLevel);
    const xpProgress = (xp / xpNeeded) * 100;

    // Bot evolution stages
    const getBotStage = (level) => {
        if (level < 3) return 'Foundation';
        if (level < 5) return 'Framing';
        if (level < 8) return 'Systems';
        if (level < 12) return 'Integration';
        return 'Mastery';
    };

    const botStage = getBotStage(botLevel);

    // Add activity manually (simulates GitHub integration)
    const addActivity = (type, details) => {
        let xpGain = 0;
        const timestamp = new Date().toLocaleTimeString();

        const activityMap = {
            commit: { xp: 10, icon: '📝', label: 'Commit' },
            project: { xp: 50, icon: '🚀', label: 'New Project' },
            language: { xp: 30, icon: '💻', label: 'New Language' },
            hours: { xp: 5, icon: '⏱️', label: 'Coding Session' }
        };

        const activity = activityMap[type];
        xpGain = activity.xp;

        // Update stats
        const newStats = { ...stats };
        if (type === 'commit') newStats.commits++;
        if (type === 'project') newStats.projects++;
        if (type === 'language' && details) {
            newStats.languages.add(details);
        }
        if (type === 'hours') newStats.totalHours += parseFloat(details) || 1;

        setStats(newStats);
        setRecentActivity(prev => [{
            type: activity.label,
            icon: activity.icon,
            xp: xpGain,
            timestamp,
            details
        }, ...prev].slice(0, 5));

        // Add XP and check for level up
        const newXp = xp + xpGain;
        if (newXp >= xpNeeded) {
            setBotLevel(prev => prev + 1);
            setXp(newXp - xpNeeded);
        } else {
            setXp(newXp);
        }
    };

    // Simulate initial state with some activity
    useEffect(() => {
        const initialActivities = [
            { type: 'project', details: 'Insulation Estimator' },
            { type: 'commit', details: 'Initial commit' },
            { type: 'language', details: 'SQL' }
        ];

        if (recentActivity.length === 0) {
            initialActivities.forEach((act, i) => {
                setTimeout(() => addActivity(act.type, act.details), i * 100);
            });
        }
    }, []);

    // Bot visualization component
    const BotVisual = ({ level, stage }) => {
        const parts = Math.min(level, 15);

        return (
            <div className="relative w-64 h-64 mx-auto mb-6">
                {/* Base platform */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 h-4 bg-gradient-to-r from-gray-600 to-gray-700 rounded-full shadow-lg"></div>

                {/* Bot body - grows with level */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center">
                    {/* Core body */}
                    <div
                        className="w-32 bg-gradient-to-b from-blue-500 to-blue-700 rounded-lg shadow-2xl border-4 border-gray-700 relative transition-all duration-500"
                        style={{ height: `${Math.max(40, parts * 4)}px` }}
                    >
                        {/* Rivets */}
                        <div className="absolute top-2 left-2 w-2 h-2 bg-gray-800 rounded-full"></div>
                        <div className="absolute top-2 right-2 w-2 h-2 bg-gray-800 rounded-full"></div>
                        <div className="absolute bottom-2 left-2 w-2 h-2 bg-gray-800 rounded-full"></div>
                        <div className="absolute bottom-2 right-2 w-2 h-2 bg-gray-800 rounded-full"></div>

                        {/* Power indicator */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <div className={`w-6 h-6 rounded-full ${level > 5 ? 'bg-green-400' : 'bg-yellow-400'} animate-pulse shadow-lg`}></div>
                        </div>
                    </div>

                    {/* Head - appears at level 3+ */}
                    {level >= 3 && (
                        <div className="w-24 h-20 bg-gradient-to-b from-gray-600 to-gray-700 rounded-t-3xl -mt-2 shadow-xl border-4 border-gray-800 relative">
                            {/* Eyes */}
                            <div className="flex justify-around items-center h-full px-4">
                                <div className="w-4 h-4 bg-cyan-400 rounded-full animate-pulse"></div>
                                <div className="w-4 h-4 bg-cyan-400 rounded-full animate-pulse"></div>
                            </div>
                            {/* Antenna */}
                            {level >= 8 && (
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                                    <div className="w-1 h-6 bg-gray-600"></div>
                                    <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse mx-auto"></div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Arms - appear at level 5+ */}
                    {level >= 5 && (
                        <>
                            <div className="absolute top-1/3 -left-12 w-8 h-2 bg-gray-600 rounded-l-full shadow-lg rotate-[-20deg]">
                                <div className="absolute left-0 w-3 h-3 bg-orange-500 rounded-full -translate-x-1/2"></div>
                            </div>
                            <div className="absolute top-1/3 -right-12 w-8 h-2 bg-gray-600 rounded-r-full shadow-lg rotate-[20deg]">
                                <div className="absolute right-0 w-3 h-3 bg-orange-500 rounded-full translate-x-1/2"></div>
                            </div>
                        </>
                    )}

                    {/* Treads/wheels - appear at level 10+ */}
                    {level >= 10 && (
                        <div className="flex gap-4 mt-2">
                            <div className="w-6 h-6 bg-gray-800 rounded-full border-2 border-gray-600"></div>
                            <div className="w-6 h-6 bg-gray-800 rounded-full border-2 border-gray-600"></div>
                        </div>
                    )}
                </div>

                {/* Build particles */}
                {[...Array(3)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-yellow-400 rounded-full animate-ping"
                        style={{
                            top: `${20 + i * 30}%`,
                            left: `${30 + i * 20}%`,
                            animationDelay: `${i * 0.3}s`
                        }}
                    ></div>
                ))}
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white p-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-8">
                    <h1 className="text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                        BuildBot Companion
                    </h1>
                    <p className="text-gray-400 text-lg">Your coding journey, visualized</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Left Column - Bot Display */}
                    <div className="lg:col-span-2 bg-gray-800 rounded-2xl p-8 shadow-2xl border border-gray-700">
                        <div className="text-center mb-6">
                            <div className="inline-block bg-gradient-to-r from-blue-500 to-cyan-500 px-6 py-2 rounded-full text-xl font-bold mb-2">
                                Level {botLevel} • {botStage}
                            </div>
                            <p className="text-gray-400 mt-2">"{getBotStage(botLevel)} phase complete"</p>
                        </div>

                        <BotVisual level={botLevel} stage={botStage} />

                        {/* XP Bar */}
                        <div className="mb-6">
                            <div className="flex justify-between text-sm mb-1">
                                <span>XP: {xp} / {xpNeeded}</span>
                                <span>{Math.round(xpProgress)}%</span>
                            </div>
                            <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
                                <div
                                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-full transition-all duration-500 rounded-full"
                                    style={{ width: `${xpProgress}%` }}
                                ></div>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                                <Github className="w-6 h-6 mx-auto mb-2 text-blue-400" />
                                <div className="text-2xl font-bold">{stats.commits}</div>
                                <div className="text-xs text-gray-400">Commits</div>
                            </div>
                            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                                <Code className="w-6 h-6 mx-auto mb-2 text-green-400" />
                                <div className="text-2xl font-bold">{stats.projects}</div>
                                <div className="text-xs text-gray-400">Projects</div>
                            </div>
                            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                                <Wrench className="w-6 h-6 mx-auto mb-2 text-orange-400" />
                                <div className="text-2xl font-bold">{stats.languages.size}</div>
                                <div className="text-xs text-gray-400">Languages</div>
                            </div>
                            <div className="bg-gray-700/50 rounded-lg p-4 text-center">
                                <Zap className="w-6 h-6 mx-auto mb-2 text-yellow-400" />
                                <div className="text-2xl font-bold">{stats.totalHours}</div>
                                <div className="text-xs text-gray-400">Hours</div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Activity Feed */}
                    <div className="space-y-6">
                        {/* Manual Activity Input */}
                        <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <TrendingUp className="w-5 h-5" />
                                Log Activity
                            </h3>
                            <div className="space-y-2">
                                <button
                                    onClick={() => addActivity('commit', 'Manual commit')}
                                    className="w-full bg-blue-600 hover:bg-blue-700 py-2 px-4 rounded-lg transition-colors text-sm font-medium"
                                >
                                    + Commit (+10 XP)
                                </button>
                                <button
                                    onClick={() => addActivity('hours', '1')}
                                    className="w-full bg-green-600 hover:bg-green-700 py-2 px-4 rounded-lg transition-colors text-sm font-medium"
                                >
                                    + 1 Hour Session (+5 XP)
                                </button>
                                <button
                                    onClick={() => {
                                        const lang = prompt('New language learned?');
                                        if (lang) addActivity('language', lang);
                                    }}
                                    className="w-full bg-purple-600 hover:bg-purple-700 py-2 px-4 rounded-lg transition-colors text-sm font-medium"
                                >
                                    + New Language (+30 XP)
                                </button>
                                <button
                                    onClick={() => {
                                        const proj = prompt('Project name?');
                                        if (proj) addActivity('project', proj);
                                    }}
                                    className="w-full bg-orange-600 hover:bg-orange-700 py-2 px-4 rounded-lg transition-colors text-sm font-medium"
                                >
                                    + New Project (+50 XP)
                                </button>
                            </div>
                        </div>

                        {/* Recent Activity */}
                        <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700">
                            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Calendar className="w-5 h-5" />
                                Recent Activity
                            </h3>
                            <div className="space-y-3">
                                {recentActivity.length === 0 ? (
                                    <p className="text-gray-500 text-sm text-center py-4">No activity yet. Start coding!</p>
                                ) : (
                                    recentActivity.map((activity, i) => (
                                        <div key={i} className="bg-gray-700/50 rounded-lg p-3 flex items-center justify-between">
                                            <div className="flex items-center gap-3">
                                                <span className="text-2xl">{activity.icon}</span>
                                                <div>
                                                    <div className="font-medium text-sm">{activity.type}</div>
                                                    {activity.details && (
                                                        <div className="text-xs text-gray-400">{activity.details}</div>
                                                    )}
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-green-400 font-bold text-sm">+{activity.xp} XP</div>
                                                <div className="text-xs text-gray-500">{activity.timestamp}</div>
                                            </div>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Languages */}
                        <div className="bg-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700">
                            <h3 className="text-xl font-bold mb-4">Tech Stack</h3>
                            <div className="flex flex-wrap gap-2">
                                {Array.from(stats.languages).map((lang, i) => (
                                    <span key={i} className="bg-blue-600/30 border border-blue-500 px-3 py-1 rounded-full text-sm">
                                        {lang}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Evolution Milestones */}
                <div className="mt-8 bg-gray-800 rounded-2xl p-6 shadow-2xl border border-gray-700">
                    <h3 className="text-xl font-bold mb-4">Evolution Roadmap</h3>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        {[
                            { level: 1, stage: 'Foundation', desc: 'Base structure' },
                            { level: 3, stage: 'Framing', desc: 'Gets a head' },
                            { level: 5, stage: 'Systems', desc: 'Grows arms' },
                            { level: 8, stage: 'Integration', desc: 'Adds antenna' },
                            { level: 10, stage: 'Mastery', desc: 'Gains mobility' }
                        ].map((milestone, i) => (
                            <div
                                key={i}
                                className={`p-4 rounded-lg text-center ${botLevel >= milestone.level
                                        ? 'bg-blue-600/30 border border-blue-500'
                                        : 'bg-gray-700/30 border border-gray-600'
                                    }`}
                            >
                                <div className="text-2xl font-bold mb-1">Lvl {milestone.level}</div>
                                <div className="text-sm font-medium mb-1">{milestone.stage}</div>
                                <div className="text-xs text-gray-400">{milestone.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer note */}
                <div className="mt-6 text-center text-sm text-gray-500">
                    <p>🔧 In production, this would connect to GitHub API, VS Code extensions, or Xcode tracking</p>
                    <p className="mt-1">For now, use the buttons to simulate your coding activity!</p>
                </div>
            </div>
        </div>
    );
};

export default BuildBot;
