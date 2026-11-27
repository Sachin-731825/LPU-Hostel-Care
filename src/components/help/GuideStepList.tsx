import React from 'react';
import { ArrowRight, Lightbulb } from 'lucide-react';
import type { ActiveScreen } from '../../types';
import type { GuideStepItem } from '../../data/helpContent';

interface GuideStepListProps {
  steps: GuideStepItem[];
  variant?: 'student' | 'staff';
  onNavigateScreen?: (screen: ActiveScreen) => void;
}

/**
 * Reusable visual step-by-step guide list for Student and Staff workflows.
 */
export const GuideStepList: React.FC<GuideStepListProps> = ({
  steps,
  variant = 'student',
  onNavigateScreen,
}) => {
  if (steps.length === 0) return null;

  return (
    <div className="help-steps-list">
      {steps.map((step) => (
        <div key={step.stepNumber} className={`help-step-card help-step-${variant}`}>
          <div className="help-step-number" aria-hidden="true">
            {step.stepNumber}
          </div>

          <div className="help-step-body">
            <div className="help-step-header">
              <h3 className="help-step-title">
                Step {step.stepNumber}: {step.title}
              </h3>

              {step.actionLabel && step.targetScreen && onNavigateScreen && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => onNavigateScreen(step.targetScreen!)}
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight size={12} />
                </button>
              )}
            </div>

            <p className="help-step-desc">{step.description}</p>

            {step.tip && (
              <div className="help-step-tip">
                <Lightbulb size={14} className="help-step-tip-icon" />
                <span>{step.tip}</span>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};
