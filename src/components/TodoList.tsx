"use client";

import React, { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Plus, ListTodo } from "lucide-react";
import TodoItem from './TodoItem';

interface Todo {
  id: string;
  text: string;
  completed: boolean;
}

const TodoList = () => {
  const [todos, setTodos] = useState<Todo[]>([
    { id: '1', text: 'Définir le protocole TEAM V3', completed: true },
    { id: '2', text: 'Créer l\'interface de la Todo App', completed: false },
    { id: '3', text: 'Ajouter des animations Framer Motion', completed: false },
  ]);
  const [inputValue, setInputValue] = useState('');

  const addTodo = () => {
    if (!inputValue.trim()) return;
    const newTodo: Todo = {
      id: Math.random().toString(36).substr(2, 9),
      text: inputValue,
      completed: false,
    };
    setTodos([newTodo, ...todos]);
    setInputValue('');
  };

  const toggleTodo = (id: string) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  const deleteTodo = (id: string) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-200">
          <ListTodo className="text-white" size={24} />
        </div>
        <div>
          <h2 className="text-2xl font-black text-gray-900 tracking-tight">Mes Tâches</h2>
          <p className="text-sm font-medium text-gray-500">Gérez votre productivité</p>
        </div>
      </div>

      <div className="flex gap-2 mb-8">
        <Input 
          placeholder="Ajouter une nouvelle tâche..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          className="rounded-2xl border-gray-200 focus:ring-blue-500 h-12 px-4"
        />
        <Button 
          onClick={addTodo}
          className="bg-blue-600 hover:bg-blue-700 rounded-2xl h-12 w-12 p-0 shadow-lg shadow-blue-100"
        >
          <Plus size={24} />
        </Button>
      </div>

      <div className="space-y-1">
        {todos.length > 0 ? (
          todos.map(todo => (
            <TodoItem 
              key={todo.id}
              {...todo}
              onToggle={toggleTodo}
              onDelete={deleteTodo}
            />
          ))
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-400 font-medium">Aucune tâche pour le moment.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList;