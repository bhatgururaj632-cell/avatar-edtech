import React from "react";
import LearningCard from "./LearningCard";

export default function LearningCardGrid({ cards, onSelectCard }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 w-full animate-soft-rise">
      {cards.map((card) => (
        <LearningCard key={card.title} card={card} onSelect={onSelectCard} />
      ))}
    </div>
  );
}