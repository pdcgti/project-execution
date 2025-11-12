import React from 'react';
import { ArrowDown, ArrowRight, CheckCircle, AlertCircle, Clock, Users } from 'lucide-react';

const ProjectWorkflow = () => {
  const stages = [
    {
      id: 1,
      title: "Project Ingestion",
      description: "Client creates or GTI creates on behalf",
      status: "placeholder",
      icon: <AlertCircle className="w-5 h-5" />
    },
    {
      id: 2,
      title: "Acknowledge Internally",
      description: "CX Lead responds with 👀 emoji on Slack",
      kpi: "Within 3 hours (standard) / 1 day (non-standard)",
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      id: 3,
      title: "Analyze Scope",
      description: "Apply correct template, review documents, clarify requirements",
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      id: 4,
      title: "Communicate with Client",
      description: "Acknowledge via platform chat, clarify scope if needed",
      kpi: "Respond within 2 working hours",
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      id: 5,
      title: "Price the Project",
      description: "Set client price per rate card, confirm currency",
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      id: 6,
      title: "Match the Project",
      description: "Select Network Partners, set fees & deadlines",
      icon: <Users className="w-5 h-5" />
    },
    {
      id: 7,
      title: "Ensure Activation",
      description: "Client activates project, activate all assignments",
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      id: 8,
      title: "Monitor Delivery",
      description: "Check in with partners, handle questions",
      icon: <Clock className="w-5 h-5" />
    },
    {
      id: 9,
      title: "Report Drafted",
      description: "Partner delivers report to assignment",
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      id: 10,
      title: "QA Conducted",
      description: "Internal or external QA reviews report",
      kpi: "NP deadline: 1-2 days before client deadline",
      icon: <CheckCircle className="w-5 h-5" />
    },
    {
      id: 11,
      title: "Final Delivery",
      description: "GTI Admin publishes report to client",
      icon: <CheckCircle className="w-5 h-5" />
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-slate-800 mb-2">
          GTI Project Management Workflow
        </h1>
        <p className="text-slate-600">End-to-end process from project creation to delivery</p>
      </div>

      <div className="space-y-4">
        {stages.map((stage, index) => (
          <React.Fragment key={stage.id}>
            <div className={`
              bg-white rounded-lg p-5 shadow-md border-l-4 transition-all hover:shadow-lg
              ${stage.status === 'placeholder' ? 'border-amber-500 bg-amber-50' : 'border-blue-500'}
            `}>
              <div className="flex items-start gap-4">
                <div className={`
                  flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center
                  ${stage.status === 'placeholder' ? 'bg-amber-100 text-amber-600' : 'bg-blue-100 text-blue-600'}
                `}>
                  {stage.icon}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`
                      text-xs font-semibold px-2 py-1 rounded
                      ${stage.status === 'placeholder' ? 'bg-amber-200 text-amber-800' : 'bg-blue-200 text-blue-800'}
                    `}>
                      Step {stage.id}
                    </span>
                    <h3 className="text-lg font-semibold text-slate-800">
                      {stage.title}
                    </h3>
                  </div>
                  
                  <p className="text-slate-600 text-sm mb-2">
                    {stage.description}
                  </p>
                  
                  {stage.kpi && (
                    <div className="flex items-center gap-2 mt-2">
                      <Clock className="w-4 h-4 text-green-600" />
                      <span className="text-xs font-medium text-green-700 bg-green-50 px-2 py-1 rounded">
                        KPI: {stage.kpi}
                      </span>
                    </div>
                  )}
                  
                  {stage.status === 'placeholder' && (
                    <div className="mt-2 text-xs text-amber-700 italic">
                      ⚠️ To be defined in detail later
                    </div>
                  )}
                </div>
              </div>
            </div>

            {index < stages.length - 1 && (
              <div className="flex justify-center">
                <ArrowDown className="w-6 h-6 text-slate-400" />
              </div>
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <h3 className="font-semibold text-blue-900 mb-2">Key Principles</h3>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• CX Lead owns project from start to finish</li>
          <li>• Client communications within 2 working hours</li>
          <li>• Partner fees due 1-2 days before client deadline</li>
          <li>• Only GTI Admins can publish final reports</li>
        </ul>
      </div>
    </div>
  );
};

export default ProjectWorkflow;