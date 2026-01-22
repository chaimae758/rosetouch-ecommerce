import React, { useState } from "react";

export function Tabs({ children, defaultValue, onValueChange, className = "" }) {
  const [activeTab, setActiveTab] = useState(defaultValue);

  const handleTabChange = (value) => {
    setActiveTab(value);
    if (onValueChange) {
      onValueChange(value);
    }
  };

  return (
    <div className={`${className}`}>
      {React.Children.map(children, (child) => {
        if (!child) return null;
        return React.cloneElement(child, {
          activeTab,
          onTabChange: handleTabChange,
        });
      })}
    </div>
  );
}

export function TabsList({ children, className = "" }) {
  return (
    <div className={`flex gap-2 border-b ${className}`}>
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children, activeTab, onTabChange, className = "" }) {
  const isActive = activeTab === value;

  return (
    <button
      onClick={() => onTabChange(value)}
      className={`px-4 py-2 transition-colors ${
        isActive
          ? "border-b-2 border-blue-600 text-blue-600 font-semibold"
          : "text-gray-600 hover:text-gray-800"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, activeTab, className = "" }) {
  if (activeTab !== value) return null;

  return <div className={`${className}`}>{children}</div>;
}
