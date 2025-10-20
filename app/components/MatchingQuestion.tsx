'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

export interface MatchingItem {
  id: string;
  content: string;
}

export interface MatchingQuestionProps {
  title: string;
  description?: string;
  leftItems: MatchingItem[];
  rightItems: MatchingItem[];
  onMatchChange?: (matches: Record<string, string>) => void;
}

export default function MatchingQuestion({
  title,
  description,
  leftItems,
  rightItems,
  onMatchChange,
}: MatchingQuestionProps) {
  const [matches, setMatches] = useState<Record<string, string>>({});
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [draggedItem, setDraggedItem] = useState<{ id: string; side: 'left' | 'right' } | null>(null);
  const [dragOverItem, setDragOverItem] = useState<string | null>(null);
  const [connections, setConnections] = useState<Array<{ x1: number; y1: number; x2: number; y2: number; color: string }>>([]);
  
  const leftRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const rightRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  const containerRef = useRef<HTMLDivElement>(null);

  const updateConnections = useCallback(() => {
    const newConnections: Array<{ x1: number; y1: number; x2: number; y2: number; color: string }> = [];
    
    Object.entries(matches).forEach(([leftId, rightId]) => {
      const leftEl = leftRefs.current.get(leftId);
      const rightEl = rightRefs.current.get(rightId);
      const container = containerRef.current;
      
      if (leftEl && rightEl && container) {
        const containerRect = container.getBoundingClientRect();
        const leftRect = leftEl.getBoundingClientRect();
        const rightRect = rightEl.getBoundingClientRect();
        
        const x1 = leftRect.right - containerRect.left;
        const y1 = leftRect.top + leftRect.height / 2 - containerRect.top;
        const x2 = rightRect.left - containerRect.left;
        const y2 = rightRect.top + rightRect.height / 2 - containerRect.top;
        
        newConnections.push({ x1, y1, x2, y2, color: '#22c55e' });
      }
    });
    
    setConnections(newConnections);
  }, [matches]);

  useEffect(() => {
    console.log('Current Matches:', matches);
    onMatchChange?.(matches);
    updateConnections();
  }, [matches, onMatchChange, updateConnections]);

  useEffect(() => {
    updateConnections();
    window.addEventListener('resize', updateConnections);
    return () => window.removeEventListener('resize', updateConnections);
  }, [updateConnections]);

  const handleItemClick = (id: string, side: 'left' | 'right') => {
    if (side === 'left') {
      if (selectedLeft === id) {
        setSelectedLeft(null);
      } else {
        setSelectedLeft(id);
      }
    } else if (side === 'right' && selectedLeft) {
      handleMatch(selectedLeft, id);
      setSelectedLeft(null);
    }
  };

  const handleMatch = (leftId: string, rightId: string) => {
    setMatches((prev) => {
      const newMatches = { ...prev };
      delete newMatches[leftId];
      Object.keys(newMatches).forEach((key) => {
        if (newMatches[key] === rightId) {
          delete newMatches[key];
        }
      });
      newMatches[leftId] = rightId;
      return newMatches;
    });
  };

  const handleRemoveMatch = (leftId: string) => {
    setMatches((prev) => {
      const newMatches = { ...prev };
      delete newMatches[leftId];
      return newMatches;
    });
  };

  const handleDragStart = (id: string, side: 'left' | 'right') => {
    setDraggedItem({ id, side });
  };

  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    setDragOverItem(id);
  };

  const handleDragLeave = () => {
    setDragOverItem(null);
  };

  const handleDrop = (e: React.DragEvent, targetId: string, targetSide: 'left' | 'right') => {
    e.preventDefault();
    setDragOverItem(null);

    if (!draggedItem) return;

    if (draggedItem.side !== targetSide && draggedItem.side === 'left') {
      handleMatch(draggedItem.id, targetId);
    } else if (draggedItem.side !== targetSide && draggedItem.side === 'right') {
      handleMatch(targetId, draggedItem.id);
    }

    setDraggedItem(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverItem(null);
  };

  const isLeftItemMatched = (leftId: string) => leftId in matches;
  const isRightItemMatched = (rightId: string) => Object.values(matches).includes(rightId);
  const getMatchedRightId = (leftId: string) => matches[leftId];
  const getMatchedLeftId = (rightId: string) => 
    Object.keys(matches).find((key) => matches[key] === rightId);

  const getMatchDisplay = (leftId: string, rightId: string) => {
    const leftItem = leftItems.find((item) => item.id === leftId);
    const rightItem = rightItems.find((item) => item.id === rightId);
    return {
      left: leftItem?.content || leftId,
      right: rightItem?.content || rightId,
    };
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6 bg-white dark:bg-gray-900 rounded-xl shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-2">
          {title}
        </h2>
        {description && (
          <p className="text-gray-600 dark:text-gray-400 text-sm">{description}</p>
        )}
        <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-sm text-blue-700 dark:text-blue-300">
            <strong>Hướng dẫn:</strong> Nhấn vào một mục bên trái, sau đó nhấn vào mục bên phải để ghép nối. 
            Hoặc kéo và thả để ghép nối.
          </p>
        </div>
      </div>

      <div ref={containerRef} className="relative grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 mb-6">
        <svg className="absolute inset-0 pointer-events-none z-0" style={{ width: '100%', height: '100%' }}>
          <defs>
            <filter id="shadow">
              <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.3"/>
            </filter>
          </defs>
          {connections.map((conn, index) => {
            const midX = (conn.x1 + conn.x2) / 2;
            return (
              <g key={index}>
                <path
                  d={`M ${conn.x1} ${conn.y1} C ${midX} ${conn.y1}, ${midX} ${conn.y2}, ${conn.x2} ${conn.y2}`}
                  stroke="#e5e7eb"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                  opacity="0.5"
                />
                <path
                  d={`M ${conn.x1} ${conn.y1} C ${midX} ${conn.y1}, ${midX} ${conn.y2}, ${conn.x2} ${conn.y2}`}
                  stroke={conn.color}
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                  filter="url(#shadow)"
                  className="transition-all duration-500"
                  style={{
                    animation: 'drawLine 0.5s ease-out'
                  }}
                />
                <circle cx={conn.x1} cy={conn.y1} r="6" fill={conn.color} opacity="0.8" />
                <circle cx={conn.x2} cy={conn.y2} r="6" fill={conn.color} opacity="0.8" />
              </g>
            );
          })}
        </svg>
        <div className="relative z-10 space-y-3">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Câu hỏi
          </h3>
          {leftItems.map((item, index) => {
            const isMatched = isLeftItemMatched(item.id);
            const isSelected = selectedLeft === item.id;
            const matchedRightId = getMatchedRightId(item.id);

            return (
              <div
                key={item.id}
                ref={(el) => {
                  if (el) leftRefs.current.set(item.id, el);
                }}
                draggable
                onDragStart={() => handleDragStart(item.id, 'left')}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => handleDragOver(e, item.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, item.id, 'left')}
                onClick={() => handleItemClick(item.id, 'left')}
                className={`
                  relative p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer min-h-[80px] flex items-center
                  ${isSelected 
                    ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30 shadow-md scale-105' 
                    : isMatched
                    ? 'border-green-400 bg-green-50 dark:bg-green-900/20'
                    : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-blue-400 hover:shadow-md'
                  }
                  ${dragOverItem === item.id ? 'ring-2 ring-blue-400' : ''}
                `}
              >
                <div className="flex items-center justify-between w-full gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-sm">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-gray-800 dark:text-gray-200 break-words text-base leading-relaxed">{item.content}</span>
                  </div>
                  {isMatched && matchedRightId && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleRemoveMatch(item.id);
                      }}
                      className="flex-shrink-0 text-red-500 hover:text-red-700 text-sm font-medium"
                      title="Xóa ghép nối"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative z-10 space-y-3">
          <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Câu trả lời
          </h3>
          {rightItems.map((item, index) => {
            const isMatched = isRightItemMatched(item.id);
            const matchedLeftId = getMatchedLeftId(item.id);
            const canMatch = selectedLeft !== null;

            return (
              <div
                key={item.id}
                ref={(el) => {
                  if (el) rightRefs.current.set(item.id, el);
                }}
                draggable
                onDragStart={() => handleDragStart(item.id, 'right')}
                onDragEnd={handleDragEnd}
                onDragOver={(e) => handleDragOver(e, item.id)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, item.id, 'right')}
                onClick={() => handleItemClick(item.id, 'right')}
                className={`
                  relative p-4 rounded-lg border-2 transition-all duration-200 cursor-pointer min-h-[80px] flex items-center
                  ${isMatched
                    ? 'border-green-400 bg-green-50 dark:bg-green-900/20'
                    : canMatch
                    ? 'border-blue-300 bg-blue-50 dark:bg-blue-900/20 hover:border-blue-500 hover:shadow-md'
                    : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 hover:border-gray-400'
                  }
                  ${dragOverItem === item.id ? 'ring-2 ring-blue-400' : ''}
                `}
              >
                <div className="flex items-center justify-between w-full gap-3">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold text-sm">
                      {index + 1}
                    </span>
                    <span className="text-gray-800 dark:text-gray-200 break-words text-base leading-relaxed">{item.content}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-3">
          Current Answer State
        </h3>
        
        <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-sm overflow-x-auto mb-4">
          <pre>{JSON.stringify(matches, null, 2)}</pre>
        </div>

        {Object.keys(matches).length > 0 ? (
          <div className="space-y-2">
            <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-2">
              Các cặp đã ghép ({Object.keys(matches).length}):
            </h4>
            {Object.entries(matches).map(([leftId, rightId]) => {
              const display = getMatchDisplay(leftId, rightId);
              return (
                <div
                  key={leftId}
                  className="flex items-center gap-3 p-2 bg-white dark:bg-gray-700 rounded-lg text-sm"
                >
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    {display.left}
                  </span>
                  <span className="text-gray-400">↔</span>
                  <span className="text-green-600 dark:text-green-400 font-medium">
                    {display.right}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-gray-500 dark:text-gray-400 text-sm italic">
            Chưa có cặp nào được ghép nối
          </p>
        )}
      </div>
    </div>
  );
}

