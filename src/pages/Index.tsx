"use client";

import React from 'react';
import TodoList from '@/components/TodoList';
import { MadeWithDyad } from "@/components/made-with-dyad";

const Index = () => {
  return (
    <div className="min-h-screen bg-gray-50/50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <TodoList />
      </div>
      <div className="mt-12">
        <MadeWithDyad />
      </div>
    </div>
  );
};

export default Index;