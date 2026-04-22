import { useState } from "react";
import { CheckCircle2, Circle, Clock } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

interface TodoItem {
  id: string;
  title: string;
  time?: string;
  completed: boolean;
  priority: "high" | "medium" | "low";
}

export function TodoList() {
  const [todos, setTodos] = useState<TodoItem[]>([
    {
      id: "1",
      title: "Take morning antibiotic",
      time: "9:00 AM",
      completed: true,
      priority: "high",
    },
    {
      id: "2",
      title: "Change wound dressing",
      time: "10:00 AM",
      completed: true,
      priority: "high",
    },
    {
      id: "3",
      title: "Ankle pump exercises (10 reps)",
      time: "11:00 AM",
      completed: false,
      priority: "medium",
    },
    {
      id: "4",
      title: "Take pain medication",
      time: "2:00 PM",
      completed: false,
      priority: "high",
    },
    {
      id: "5",
      title: "Quadriceps sets exercise",
      time: "3:00 PM",
      completed: false,
      priority: "medium",
    },
    {
      id: "6",
      title: "Evening antibiotic",
      time: "9:00 PM",
      completed: false,
      priority: "high",
    },
    {
      id: "7",
      title: "Elevate leg for 30 minutes",
      completed: false,
      priority: "low",
    },
  ]);

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="space-y-3">
      {/* Progress Summary */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-900">Today's Progress</span>
            <span className="text-sm font-semibold text-green-700">
              {completedCount}/{todos.length} completed
            </span>
          </div>
          <div className="w-full bg-green-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(completedCount / todos.length) * 100}%` }}
            ></div>
          </div>
        </CardContent>
      </Card>

      {/* Todo Items */}
      <div className="space-y-2">
        {todos.map((todo) => (
          <Card
            key={todo.id}
            className={`cursor-pointer transition-all duration-200 ${
              todo.completed ? "bg-gray-50 opacity-60" : "hover:shadow-md"
            }`}
            onClick={() => toggleTodo(todo.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">
                  {todo.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-green-600" />
                  ) : (
                    <Circle className="w-6 h-6 text-gray-400" />
                  )}
                </div>
                <div className="flex-1">
                  <p
                    className={`font-medium ${
                      todo.completed
                        ? "line-through text-gray-500"
                        : "text-gray-900"
                    }`}
                  >
                    {todo.title}
                  </p>
                  {todo.time && (
                    <div className="flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3 text-gray-500" />
                      <span className="text-xs text-gray-600">{todo.time}</span>
                    </div>
                  )}
                </div>
                {!todo.completed && todo.priority === "high" && (
                  <Badge className="bg-red-100 text-red-800 border-red-300">
                    Priority
                  </Badge>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
