import React from 'react';
import type { Card } from '../types';


interface Props {
    cards: Card[];
    activeCard: string | null;
    unlocked: boolean;
}


export const CardList: React.FC<Props> = ({ cards, activeCard, unlocked }) => (
    <div className="flex gap-4 mb-6">
        {cards.map((card) => {
            const isActive = unlocked && activeCard === card.id;
            return (
                <div key={card.id} className={`p-3 rounded-2xl shadow-md w-48 ${isActive ? 'scale-105 ring-4 ring-blue-300' : ''}`}>
                    <div className="text-sm">{card.label}</div>
                    <div className="font-mono mt-2">{card.number}</div>
                    {isActive && <div className="mt-2 text-xs text-green-700">Active</div>}
                </div>
            );
        })}
    </div>
);