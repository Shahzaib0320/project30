// src/app/components/ArticleCard.tsx
import React from 'react';

type Props = {
  title: string;
  summary: string;
  date: string;
};

const ArticleCard: React.FC<Props> = ({ title, summary, date }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-6 hover:shadow-md transition">
      <h2 className="text-xl font-semibold mb-2 text-gray-800">{title}</h2>
      <p className="text-sm text-gray-500 mb-4">{date}</p>
      <p className="text-gray-700 text-sm">{summary}</p>
    </div>
  );
};

export default ArticleCard;
