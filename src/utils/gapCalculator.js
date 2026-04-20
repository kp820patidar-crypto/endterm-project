// src/utils/gapCalculator.js
// Computes skill gaps between self-assessed levels and required levels

/**
 * @param {Array} requiredSkills - Array of { name, maxLevel, ... }
 * @param {Object} selfAssessed  - Map of { skillName: currentLevel }
 * @returns {Array} gaps         - Array of gap objects sorted by gap descending
 */
export function calculateGaps(requiredSkills, selfAssessed) {
  return requiredSkills.map((skill) => {
    const current  = selfAssessed[skill.name] ?? 0;
    const required = skill.maxLevel;
    const gap      = Math.max(0, required - current);
    const pct      = Math.round((current / required) * 100);
    const priority =
      gap >= 4 ? 'critical' :
      gap >= 3 ? 'high'     :
      gap >= 2 ? 'medium'   :
      gap >= 1 ? 'low'      :
                 'none';

    return {
      name:         skill.name,
      category:     skill.category,
      currentLevel: current,
      required:     required,
      gap,
      pct,
      priority,
      resources:    skill.resources || [],
      description:  skill.description,
    };
  }).sort((a, b) => b.gap - a.gap);
}

/**
 * Returns a summary object for the overall skill gap state
 */
export function getGapSummary(gaps) {
  const total    = gaps.length;
  const complete = gaps.filter((g) => g.gap === 0).length;
  const avgPct   = Math.round(gaps.reduce((s, g) => s + g.pct, 0) / total);
  const critical = gaps.filter((g) => g.priority === 'critical').length;
  const high     = gaps.filter((g) => g.priority === 'high').length;

  return { total, complete, avgPct, critical, high };
}

/**
 * Format gap data for Recharts radar chart
 */
export function toRadarData(gaps) {
  return gaps.map((g) => ({
    skill:    g.name.length > 14 ? g.name.slice(0, 12) + '…' : g.name,
    fullName: g.name,
    You:      g.currentLevel,
    Required: g.required,
  }));
}

/**
 * Format gap data for Recharts bar chart
 */
export function toBarData(gaps) {
  return gaps
    .filter((g) => g.gap > 0)
    .map((g) => ({
      skill:    g.name.length > 16 ? g.name.slice(0, 14) + '…' : g.name,
      fullName: g.name,
      Gap:      g.gap,
      fill:     g.priority === 'critical' ? '#f43f5e' :
                g.priority === 'high'     ? '#f97316' :
                g.priority === 'medium'   ? '#eab308' :
                                            '#22c55e',
    }));
}
