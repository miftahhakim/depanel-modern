import { installationSteps } from "../data/installation";

export default function InstallationSteps() {
  return (
    <div className="installation-timeline">
      {installationSteps.map((step, index) => (
        <div key={step.step} className="installation-step">
          <div className="step-number">{step.step}</div>
          <div className="step-content">
            <h4 className="step-title">{step.title}</h4>
            <p className="step-desc">{step.description}</p>
          </div>
          {index < installationSteps.length - 1 && (
            <div className="step-connector"></div>
          )}
        </div>
      ))}
    </div>
  );
}
