"use client";

import React from 'react';
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Trash2, GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  id: string;
  text: string;
  completed: boolean;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const TodoItem = ({ id, text, completed, onToggle, onDelete }: TodoItemProps) => {
  return (
    <div className={cn(
      "flex items-center justify-between p-4 mb-3 bg-white rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md group",
      completed && "bg-gray-50/50 opacity-75"
    )}>
      <div className="flex items-center gap-4 flex-1">
        <div className="cursor-grab text-gray-300 hover:text-gray-400">
          <GripVertical size={18} />
        </div>
        <Checkbox 
          id={id} 
          checked={completed} 
          onCheckedChange={() => onToggle(id)}
          className="w-5 h-5 rounded-md border-2 border-blue-200 data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
        />
        <label 
          htmlFor={id}
          className={cn(
            "text-sm font-medium text-gray-700 cursor-pointer transition-all",
            completed && "line-through text-gray-400"
          )}
        >
          {text}
        </label>
      </div>
      
      <Button 
        variant="ghost" 
        size="icon" 
        onClick={() => onDelete(id)}
        className="text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"
      >
        <Trash2 size={18} />
      </Button>
    </div>
  );
};

export default TodoItem;