// src/utils/learningPlanGenerator.js
// Auto-generates a prioritized learning plan from skill gap analysis

/**
 * @param {Array} gaps        - Output of calculateGaps()
 * @param {Object} roleData   - Full role object from rolesData
 * @returns {Array} plan items sorted by priority
 */
export function generateLearningPlan(gaps, roleData) {
  // Skip skills with no gap
  const actionable = gaps.filter((g) => g.gap > 0);

  return actionable.map((gap) => {
    // Find full skill object for extra metadata
    const skillDef = roleData.requiredSkills.find((s) => s.name === gap.name) || {};

    // Generate suggested weekly commitment based on gap size
    const weeksEstimate =
      gap.gap >= 4 ? '8–12 weeks' :
      gap.gap >= 3 ? '6–8 weeks'  :
      gap.gap >= 2 ? '3–5 weeks'  :
                     '1–2 weeks'  ;

    const hoursPerWeek =
      gap.priority === 'critical' ? '10–15 hrs/week' :
      gap.priority === 'high'     ? '7–10 hrs/week'  :
      gap.priority === 'medium'   ? '4–7 hrs/week'   :
                                    '2–4 hrs/week'   ;

    return {
      skillName:    gap.name,
      category:     gap.category,
      priority:     gap.priority,
      gap:          gap.gap,
      currentLevel: gap.currentLevel,
      required:     gap.required,
      description:  skillDef.description || '',
      resources:    (skillDef.resources || []).map((r) => ({
        ...r,
        typeLabel: r.type === 'article' ? '📄 Article' :
                   r.type === 'course'  ? '🎓 Course'  :
                                          '🛠️ Project' ,
      })),
      weeksEstimate,
      hoursPerWeek,
      milestones: buildMilestones(gap),
    };
  }).sort((a, b) => {
    const order = { critical: 0, high: 1, medium: 2, low: 3 };
    return order[a.priority] - order[b.priority];
  });
}

function buildMilestones(gap) {
  const milestones = [];
  const step = Math.max(1, Math.ceil(gap.gap / 3));
  let current = gap.currentLevel;
  let week = 0;

  while (current < gap.required) {
    const next = Math.min(current + step, gap.required);
    week += Math.ceil(gap.gap / 3) * 2;
    milestones.push({
      label:   `Level ${current} → ${next}`,
      targetWeek: `Week ${week}`,
      done: false,
    });
    current = next;
  }

  return milestones;
}
