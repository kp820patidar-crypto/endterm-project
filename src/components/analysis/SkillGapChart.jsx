// src/components/analysis/SkillGapChart.jsx
import { useMemo } from 'react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell, ResponsiveContainer, Legend,
} from 'recharts';
import { useUserProfile } from '../../contexts/UserProfileContext';
import { toRadarData, toBarData } from '../../utils/gapCalculator';
import Card, { CardHeader } from '../ui/Card';

export default function SkillGapChart() {
  const { gaps } = useUserProfile();

  const radarData = useMemo(() => toRadarData(gaps), [gaps]);
  const barData   = useMemo(() => toBarData(gaps),   [gaps]);

  if (!gaps.length) return null;

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* Radar Chart */}
      <Card>
        <CardHeader title="Skill Radar" subtitle="You vs. Required levels" icon="🕸️" />
        <ResponsiveContainer width="100%" height={300}>
          <RadarChart data={radarData} margin={{ top: 10, right: 30, bottom: 10, left: 30 }}>
            <PolarGrid stroke="rgba(255,255,255,0.08)" />
            <PolarAngleAxis
              dataKey="skill"
              tick={{ fill: '#94a3b8', fontSize: 11 }}
            />
            <PolarRadiusAxis
              domain={[0, 5]}
              tick={{ fill: '#475569', fontSize: 10 }}
              axisLine={false}
              tickCount={6}
            />
            <Radar name="Required" dataKey="Required" stroke="#6366f1" fill="#6366f1" fillOpacity={0.15} strokeWidth={2} />
            <Radar name="You"      dataKey="You"      stroke="#10b981" fill="#10b981" fillOpacity={0.25} strokeWidth={2} dot={{ fill: '#10b981', r: 4 }} />
            <Legend
              formatter={(val) => <span style={{ color: '#94a3b8', fontSize: 12 }}>{val}</span>}
            />
            <Tooltip
              contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#e2e8f0' }}
              formatter={(val, name) => [`${val}/5`, name]}
              labelFormatter={(label) => radarData.find((d) => d.skill === label)?.fullName || label}
            />
          </RadarChart>
        </ResponsiveContainer>
      </Card>

      {/* Bar Chart */}
      <Card>
        <CardHeader title="Gap Magnitude" subtitle="Skills with the largest gaps (higher = more work needed)" icon="📊" />
        {barData.length ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData} margin={{ top: 10, right: 10, bottom: 40, left: 0 }}>
              <XAxis
                dataKey="skill"
                tick={{ fill: '#94a3b8', fontSize: 10 }}
                angle={-30}
                textAnchor="end"
                interval={0}
              />
              <YAxis domain={[0, 5]} tick={{ fill: '#475569', fontSize: 10 }} />
              <Tooltip
                contentStyle={{ background: '#1a1a2e', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#e2e8f0' }}
                formatter={(val, _, { payload }) => [`Gap: ${val} levels`, payload.fullName]}
              />
              <Bar dataKey="Gap" radius={[6, 6, 0, 0]} maxBarSize={48}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-64 text-emerald-400">
            🎉 No gaps to close — you're ready for this role!
          </div>
        )}
      </Card>
    </div>
  );
}
