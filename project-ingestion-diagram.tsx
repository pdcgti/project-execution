import React from 'react';
import { Globe, Mail, Code, ArrowRightLeft, ArrowDown, CheckCircle } from 'lucide-react';

const ProjectIngestion = () => {
  const ingestionMethods = [
    {
      id: 1,
      title: "Direct Platform Creation",
      description: "User logs into platform and uses project creation workflow",
      icon: <Globe className="w-6 h-6" />,
      color: "blue",
      actor: "Client User",
      automation: "Manual",
      steps: [
        "User logs into GTI platform",
        "Navigates to project creation",
        "Completes project form",
        "Submits project"
      ]
    },
    {
      id: 2,
      title: "Email to Support",
      description: "User emails support@ which creates Freshdesk ticket; GTI rep creates project on behalf",
      icon: <Mail className="w-6 h-6" />,
      color: "green",
      actor: "Client User → GTI Rep",
      automation: "Semi-automated",
      steps: [
        "User emails support@gtintel.io",
        "Email auto-forwarded to Freshdesk",
        "Freshdesk ticket created",
        "GTI client rep reviews ticket",
        "Rep creates project using client account"
      ]
    },
    {
      id: 3,
      title: "API Integration",
      description: "Technical users create predefined project types via API call",
      icon: <Code className="w-6 h-6" />,
      color: "purple",
      actor: "Client System",
      automation: "Fully automated",
      steps: [
        "Client system makes API call",
        "API validates request & credentials",
        "Project auto-created from predefined template",
        "Confirmation returned to client system"
      ]
    },
    {
      id: 4,
      title: "Platform Escalation",
      description: "User escalates from separate GTI platform; button press creates project here",
      icon: <ArrowRightLeft className="w-6 h-6" />,
      color: "orange",
      actor: "Client User (Other Platform)",
      automation: "Automated",
      steps: [
        "User working in separate GTI platform",
        "Identifies need for escalation",
        "Presses escalation button",
        "Project auto-created on main platform"
      ]
    }
  ];

  const getColorClasses = (color) => {
    const colors = {
      blue: {
        border: "border-blue-500",
        bg: "bg-blue-100",
        text: "text-blue-600",
        badge: "bg-blue-200 text-blue-800"
      },
      green: {
        border: "border-green-500",
        bg: "bg-green-100",
        text: "text-green-600",
        badge: "bg-green-200 text-green-800"
      },
      purple: {
        border: "border-purple-500",
        bg: "bg-purple-100",
        text: "text-purple-600",
        badge: "bg-purple-200 text-purple-800"
      },
      orange: {
        border: "border-orange-500",
        bg: "bg-orange-100",
        text: "text-orange-600",
        badge: "bg-orange-200 text-orange-800"
      }
    };
    return colors[color];
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          Project Ingestion Methods
        </h1>
        <p className="text-slate-600">Four pathways for creating projects on the GTI platform</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {ingestionMethods.map((method) => {
          const colors = getColorClasses(method.color);
          return (
            <div
              key={method.id}
              className={`bg-white rounded-lg p-6 shadow-md border-l-4 ${colors.border} hover:shadow-lg transition-all`}
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${colors.bg} ${colors.text}`}>
                  {method.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-800 mb-1">
                    {method.title}
                  </h3>
                  <p className="text-sm text-slate-600 mb-3">
                    {method.description}
                  </p>
                  <div className="flex gap-2 mb-3">
                    <span className="text-xs font-medium bg-slate-200 text-slate-700 px-2 py-1 rounded">
                      {method.actor}
                    </span>
                    <span className={`text-xs font-medium px-2 py-1 rounded ${colors.badge}`}>
                      {method.automation}
                    </span>
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <h4 className="text-xs font-semibold text-slate-700 mb-2 uppercase">Process Flow</h4>
                <div className="space-y-2">
                  {method.steps.map((step, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${colors.bg} ${colors.text}`}>
                        {idx + 1}
                      </span>
                      <span className="text-xs text-slate-600 flex-1">
                        {step}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-lg p-6 shadow-md border-t-4 border-slate-600">
        <div className="flex items-center gap-3 mb-4">
          <ArrowDown className="w-6 h-6 text-slate-600" />
          <h3 className="text-lg font-semibold text-slate-800">
            All Methods Lead To →
          </h3>
        </div>
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border-2 border-blue-300">
          <div className="flex items-center gap-3">
            <CheckCircle className="w-8 h-8 text-blue-600" />
            <div>
              <h4 className="font-semibold text-slate-800">Project Created on Platform</h4>
              <p className="text-sm text-slate-600">
                Notification sent to #cx-project-updates → CX Lead acknowledges with 👀 → Project management workflow begins
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
          <h4 className="font-semibold text-blue-900 text-sm mb-2">📊 Automation Level</h4>
          <ul className="text-xs text-blue-800 space-y-1">
            <li>• Fully Automated: 50% (Methods 3, 4)</li>
            <li>• Semi-Automated: 25% (Method 2)</li>
            <li>• Manual: 25% (Method 1)</li>
          </ul>
        </div>

        <div className="bg-green-50 rounded-lg p-4 border border-green-200">
          <h4 className="font-semibold text-green-900 text-sm mb-2">⚡ Optimization Ideas</h4>
          <ul className="text-xs text-green-800 space-y-1">
            <li>• Email parsing for auto-population</li>
            <li>• Template suggestion AI</li>
            <li>• Unified ingestion tracking</li>
          </ul>
        </div>

        <div className="bg-purple-50 rounded-lg p-4 border border-purple-200">
          <h4 className="font-semibold text-purple-900 text-sm mb-2">🔍 Key Metrics</h4>
          <ul className="text-xs text-purple-800 space-y-1">
            <li>• Projects by ingestion method</li>
            <li>• Time to acknowledgment</li>
            <li>• Error rates per method</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ProjectIngestion;