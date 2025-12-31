import React from 'react';

interface CategorySelectorProps {
  categories: string[];
  onSelect: (categoryFile: string) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ categories, onSelect }) => {
  return (
    <div className="category-selector">
      <h2>Select a Category</h2>
      <div className="category-list">
        {categories.map((cat) => (
          <button key={cat} onClick={() => onSelect(cat)} className="category-button">
            {cat.replace('.json', '').replace(/-/g, ' ').toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;
