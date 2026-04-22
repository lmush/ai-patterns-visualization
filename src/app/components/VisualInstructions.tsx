import { useState } from "react";
import { ChevronLeft, ChevronRight, X, Play } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent } from "./ui/dialog";

interface InstructionStep {
  id: number;
  title: string;
  description: string;
  image: string;
  duration?: string;
  tips?: string;
}

interface VisualGuide {
  id: string;
  title: string;
  category: string;
  steps: InstructionStep[];
  totalDuration: string;
}

export function VisualInstructions() {
  const [selectedGuide, setSelectedGuide] = useState<VisualGuide | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  const guides: VisualGuide[] = [
    {
      id: "wound-care",
      title: "Changing Your Dressing",
      category: "Wound Care",
      totalDuration: "5 min",
      steps: [
        {
          id: 1,
          title: "Wash Your Hands",
          description: "Wash hands thoroughly with soap and warm water for at least 20 seconds. Dry with a clean towel.",
          image: "https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=800",
          duration: "30 sec",
          tips: "Use antibacterial soap if available",
        },
        {
          id: 2,
          title: "Gather Supplies",
          description: "Prepare sterile gauze, medical tape, antiseptic solution, and gloves on a clean surface.",
          image: "https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=800",
          duration: "1 min",
        },
        {
          id: 3,
          title: "Remove Old Dressing",
          description: "Gently peel away the old dressing. If it sticks, dampen it with sterile water first.",
          image: "https://images.unsplash.com/photo-1659019479941-1fd644624339?w=800",
          duration: "1 min",
          tips: "Pull parallel to skin, not upward",
        },
        {
          id: 4,
          title: "Clean the Area",
          description: "Use antiseptic solution on a sterile gauze pad. Clean from the center outward in a circular motion.",
          image: "https://images.unsplash.com/photo-1579154392429-0e6b4e850ad2?w=800",
          duration: "1 min",
        },
        {
          id: 5,
          title: "Apply New Dressing",
          description: "Place sterile gauze over the wound. Secure with medical tape, ensuring it's snug but not too tight.",
          image: "https://images.unsplash.com/photo-1584308972272-9e4e7685e80f?w=800",
          duration: "1 min",
          tips: "Change dressing daily or if it becomes wet",
        },
      ],
    },
    {
      id: "quad-sets",
      title: "Quadriceps Sets Exercise",
      category: "Physical Therapy",
      totalDuration: "3 min",
      steps: [
        {
          id: 1,
          title: "Starting Position",
          description: "Lie flat on your back with legs extended. Place a rolled towel under your knee for support.",
          image: "https://images.unsplash.com/photo-1768644675720-2f274f84c87a?w=800",
          duration: "Setup",
        },
        {
          id: 2,
          title: "Tighten Your Thigh",
          description: "Tighten the muscle on top of your thigh by pushing your knee down into the towel.",
          image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800",
          duration: "5 sec hold",
          tips: "You should see your kneecap move slightly up",
        },
        {
          id: 3,
          title: "Hold and Release",
          description: "Hold the contraction for 5 seconds, then relax for 5 seconds. Repeat 10 times.",
          image: "https://images.unsplash.com/photo-1598632640487-6ea4a4e8b963?w=800",
          duration: "10 reps",
          tips: "Breathe normally, don't hold your breath",
        },
      ],
    },
    {
      id: "ankle-pumps",
      title: "Ankle Pump Exercise",
      category: "Physical Therapy",
      totalDuration: "2 min",
      steps: [
        {
          id: 1,
          title: "Lie Comfortably",
          description: "Lie on your back or sit with your leg extended. Relax your leg completely.",
          image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800",
          duration: "Setup",
        },
        {
          id: 2,
          title: "Point Your Toes",
          description: "Slowly point your toes away from your body, like pressing a gas pedal.",
          image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800",
          duration: "2 sec",
          tips: "Move only your ankle, keep leg still",
        },
        {
          id: 3,
          title: "Flex Your Foot",
          description: "Pull your toes back toward your body. You should feel a stretch in your calf.",
          image: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?w=800",
          duration: "2 sec",
          tips: "Repeat 10 times every hour while awake",
        },
      ],
    },
  ];

  const nextStep = () => {
    if (selectedGuide && currentStep < selectedGuide.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const closeGuide = () => {
    setSelectedGuide(null);
    setCurrentStep(0);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-3">
        {guides.map((guide) => (
          <Card
            key={guide.id}
            className="cursor-pointer hover:shadow-lg transition-all duration-200 border-2 hover:border-blue-300"
            onClick={() => {
              setSelectedGuide(guide);
              setCurrentStep(0);
            }}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <img
                    src={guide.steps[0].image}
                    alt={guide.title}
                    className="w-20 h-20 rounded-lg object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-30 rounded-lg flex items-center justify-center">
                    <Play className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <Badge variant="secondary" className="mb-2 text-xs">
                    {guide.category}
                  </Badge>
                  <h3 className="font-semibold text-gray-900 mb-1">{guide.title}</h3>
                  <p className="text-sm text-gray-600">
                    {guide.steps.length} steps • {guide.totalDuration}
                  </p>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Step-by-Step Dialog */}
      <Dialog open={!!selectedGuide} onOpenChange={closeGuide}>
        <DialogContent className="max-w-2xl max-h-[90vh] p-0 overflow-hidden">
          {selectedGuide && (
            <div className="flex flex-col h-full">
              {/* Header */}
              <div className="p-4 border-b bg-white sticky top-0 z-10">
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="secondary">{selectedGuide.category}</Badge>
                  <Button variant="ghost" size="sm" onClick={closeGuide}>
                    <X className="w-5 h-5" />
                  </Button>
                </div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {selectedGuide.title}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  Step {currentStep + 1} of {selectedGuide.steps.length}
                </p>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-200 h-1">
                <div
                  className="bg-blue-600 h-1 transition-all duration-300"
                  style={{
                    width: `${((currentStep + 1) / selectedGuide.steps.length) * 100}%`,
                  }}
                ></div>
              </div>

              {/* Step Content */}
              <div className="flex-1 overflow-y-auto p-6">
                <div className="max-w-xl mx-auto">
                  <img
                    src={selectedGuide.steps[currentStep].image}
                    alt={selectedGuide.steps[currentStep].title}
                    className="w-full rounded-lg shadow-lg mb-6"
                  />

                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-2xl font-semibold text-gray-900">
                          {selectedGuide.steps[currentStep].title}
                        </h3>
                        {selectedGuide.steps[currentStep].duration && (
                          <Badge className="bg-blue-100 text-blue-800">
                            {selectedGuide.steps[currentStep].duration}
                          </Badge>
                        )}
                      </div>
                      <p className="text-lg text-gray-700 leading-relaxed">
                        {selectedGuide.steps[currentStep].description}
                      </p>
                    </div>

                    {selectedGuide.steps[currentStep].tips && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                        <p className="text-sm font-medium text-blue-900 mb-1">💡 Pro Tip</p>
                        <p className="text-sm text-blue-800">
                          {selectedGuide.steps[currentStep].tips}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Navigation Footer */}
              <div className="p-4 border-t bg-white sticky bottom-0">
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    className="flex-1"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" />
                    Previous
                  </Button>
                  {currentStep < selectedGuide.steps.length - 1 ? (
                    <Button onClick={nextStep} className="flex-1">
                      Next
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </Button>
                  ) : (
                    <Button onClick={closeGuide} className="flex-1 bg-green-600 hover:bg-green-700">
                      Complete
                    </Button>
                  )}
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
