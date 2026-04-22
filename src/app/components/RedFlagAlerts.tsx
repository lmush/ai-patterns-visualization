import { AlertTriangle, Phone, ThermometerSun, Activity, Droplets, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";

interface RedFlag {
  id: string;
  symptom: string;
  description: string;
  icon: any;
  severity: "emergency" | "urgent" | "concern";
  action: string;
}

export function RedFlagAlerts() {
  const redFlags: RedFlag[] = [
    {
      id: "fever",
      symptom: "High Fever",
      description: "Temperature above 101°F (38.3°C) that doesn't go down with medication",
      icon: ThermometerSun,
      severity: "emergency",
      action: "Call 911 or go to ER immediately",
    },
    {
      id: "breathing",
      symptom: "Difficulty Breathing",
      description: "Shortness of breath, chest pain, or rapid breathing",
      icon: Activity,
      severity: "emergency",
      action: "Call 911 immediately",
    },
    {
      id: "severe-pain",
      symptom: "Severe Pain",
      description: "Pain level 8/10 or higher that doesn't improve with medication",
      icon: Zap,
      severity: "urgent",
      action: "Contact care team within 1 hour",
    },
    {
      id: "wound-issues",
      symptom: "Wound Problems",
      description: "Increasing redness, warmth, swelling, pus, or foul smell from incision",
      icon: Droplets,
      severity: "urgent",
      action: "Contact care team today",
    },
    {
      id: "leg-swelling",
      symptom: "Sudden Leg Swelling",
      description: "One leg significantly more swollen than the other, with warmth and pain",
      icon: AlertTriangle,
      severity: "emergency",
      action: "Call 911 - possible blood clot",
    },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "emergency":
        return "bg-red-500 text-white";
      case "urgent":
        return "bg-orange-500 text-white";
      case "concern":
        return "bg-yellow-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const emergencyFlags = redFlags.filter((f) => f.severity === "emergency");
  const urgentFlags = redFlags.filter((f) => f.severity === "urgent");

  return (
    <div className="space-y-4">
      {/* Emergency Header */}
      <Card className="bg-red-500 text-white border-0">
        <CardContent className="p-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-lg">Know the Warning Signs</h3>
              <p className="text-sm text-red-100">
                If you experience any of these symptoms, take action immediately
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Emergency Symptoms */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <h3 className="font-semibold text-gray-900">
            Call 911 Immediately If You Have:
          </h3>
        </div>
        {emergencyFlags.map((flag) => {
          const Icon = flag.icon;
          return (
            <Card
              key={flag.id}
              className="border-2 border-red-200 bg-red-50"
            >
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {flag.symptom}
                    </h4>
                    <p className="text-sm text-gray-700 mb-2">
                      {flag.description}
                    </p>
                    <Badge className="bg-red-600 text-white">
                      {flag.action}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Urgent Symptoms */}
      <div className="space-y-3 mt-6">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
          <h3 className="font-semibold text-gray-900">
            Contact Your Care Team Soon:
          </h3>
        </div>
        {urgentFlags.map((flag) => {
          const Icon = flag.icon;
          return (
            <Card
              key={flag.id}
              className="border-2 border-orange-200 bg-orange-50"
            >
              <CardContent className="p-4">
                <div className="flex gap-3">
                  <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900 mb-1">
                      {flag.symptom}
                    </h4>
                    <p className="text-sm text-gray-700 mb-2">
                      {flag.description}
                    </p>
                    <Badge className="bg-orange-600 text-white">
                      {flag.action}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        <Button className="bg-red-600 hover:bg-red-700 h-20 flex-col gap-1">
          <Phone className="w-6 h-6" />
          <span>Call 911</span>
        </Button>
        <Link to="/agent" className="flex-1">
          <Button variant="outline" className="w-full h-20 flex-col gap-1 border-2">
            <Phone className="w-6 h-6" />
            <span>Contact Agent</span>
          </Button>
        </Link>
      </div>

      {/* Reassurance Note */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <p className="text-sm text-blue-900">
            <strong>Remember:</strong> It's always better to reach out if you're
            concerned. Your care team is here to help, and there's no such thing as a
            silly question when it comes to your recovery.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
