import React from 'react';
import type { CategoryManifestItem } from '../types';

interface CategorySelectorProps {
  categories: (CategoryManifestItem | string)[];
  onSelect: (categoryFile: string) => void;
}

const CategorySelector: React.FC<CategorySelectorProps> = ({ categories, onSelect }) => {
  return (
    <div className="category-selector">
      <h2>Select a Category</h2>
      <div className="category-list">
        {categories.map((cat) => {
          // Fallback for transition period or cache issues
          const isString = typeof cat === 'string';
          const name = isString ? (cat as string).replace('.json', '').replace(/-/g, ' ') : (cat as CategoryManifestItem).name;
          const file = isString ? (cat as string) : (cat as CategoryManifestItem).file;
          const color = isString ? undefined : (cat as CategoryManifestItem).color;
          const ageRange = isString ? undefined : (cat as CategoryManifestItem).ageRange;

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
