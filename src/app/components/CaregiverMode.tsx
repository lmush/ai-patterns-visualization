import { Users } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Switch } from "./ui/switch";

interface CaregiverModeProps {
  enabled: boolean;
  onToggle: () => void;
}

export function CaregiverMode({ enabled, onToggle }: CaregiverModeProps) {
  return (
    <Card className={`border-2 ${enabled ? "bg-purple-50 border-purple-300" : "border-gray-200"}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
            enabled ? "bg-purple-500" : "bg-gray-200"
          }`}>
            <Users className={`w-6 h-6 ${enabled ? "text-white" : "text-gray-500"}`} />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900">
              {enabled ? "Caregiver Mode Active" : "Caregiver Mode"}
            </h3>
            <p className="text-sm text-gray-600">
              {enabled 
                ? "Viewing as family caregiver with full access"
                : "Enable to view as a family caregiver"}
            </p>
          </div>
          <Switch checked={enabled} onCheckedChange={onToggle} />
        </div>
        
        {enabled && (
          <div className="mt-4 pt-4 border-t border-purple-200 space-y-2">
            <p className="text-sm font-medium text-purple-900">Caregiver Features:</p>
            <ul className="text-sm text-purple-800 space-y-1">
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-0.5">•</span>
                <span>View all medication schedules and mark doses as given</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-0.5">•</span>
                <span>Access to patient's recovery progress and photos</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-0.5">•</span>
                <span>Contact care team on behalf of patient</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-500 mt-0.5">•</span>
                <span>Receive emergency alerts and red flag notifications</span>
              </li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
