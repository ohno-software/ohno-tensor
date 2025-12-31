import React from 'react';
import type { CategoryManifestItem } from '../types';

interface CategorySelectorProps {
  categories: CategoryManifestItem[];
  onSelect: (categoryFile: string) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ categories, onSelect }) => {
  return (
    <div className="category-selector">
      <h2>Select a Category</h2>
      <div className="category-list">
        {categories.map((cat) => (
          <button 
            key={cat.file} 
            onClick={() => onSelect(cat.file)} 
            className="category-button"
            style={cat.color ? { borderColor: cat.color, color: cat.color } : {}}
          >
            <span className="category-name">{cat.name}</span>
            {cat.ageRange && <span className="age-range">{cat.ageRange}</span>}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;
