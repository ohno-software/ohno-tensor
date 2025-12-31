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
        {categories.map((cat) => {
          // Fallback for transition period or cache issues
          const name = typeof cat === 'string' ? cat.replace('.json', '').replace(/-/g, ' ') : cat.name;
          const file = typeof cat === 'string' ? cat : cat.file;
          const color = typeof cat === 'string' ? undefined : cat.color;
          const ageRange = typeof cat === 'string' ? undefined : cat.ageRange;

          return (
            <button 
              key={file} 
              onClick={() => onSelect(file)} 
              className="category-button"
              style={color ? { borderColor: color, color: color } : {}}
            >
              <span className="category-name">{name}</span>
              {ageRange && <span className="age-range">{ageRange}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategorySelector;
