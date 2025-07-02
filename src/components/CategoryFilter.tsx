
import React from 'react';
import { Category, categoryToColor } from '../PlanetData';
import { useCategoryContext } from '../context/CategoryContext';

const CategoryFilter = () => {
  const categories = Object.keys(Category).filter(key => isNaN(Number(key)));
  const { selectedCategories, setSelectedCategories } = useCategoryContext();

  const handleSelectAll = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.checked) {
      setSelectedCategories(categories);
    } else {
      setSelectedCategories([]);
    }
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(c => c !== category)
        : [...prev, category]
    );
  };

  return (
    <div style={{
      position: 'fixed',
      top: '50%',
      right: '20px',
      transform: 'translateY(-50%)',
      zIndex: 100,
      color: 'white',
      fontFamily: 'pixel',
      backgroundColor: 'rgba(0, 0, 0, 0.25)',
      padding: '20px',
      borderRadius: '10px',
      fontSize: '30px'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem'}}>
        <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <input
            type="checkbox"
            onChange={handleSelectAll}
            checked={selectedCategories.length === categories.length}
            style={{ display: 'none' }} // Hide original checkbox
          />
          <span style={{
            width: '25px',
            height: '25px',
            borderRadius: '50%',
            border: '2px solid white',
            backgroundColor: selectedCategories.length === categories.length ? 'white' : 'transparent',
            display: 'inline-block',
            marginRight: '10px'
          }}></span>
          Select All
        </label>
        <hr style={{ borderColor: 'rgba(255, 255, 255, 0.25)' }} />
        
        {categories.map(category => (
          <div key={category}>
            <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
              <input
                type="checkbox"
                value={category}
                checked={selectedCategories.includes(category)}
                onChange={() => handleCategoryChange(category)}
                style={{ display: 'none' }} // Hide original checkbox
              />
              <span style={{
                width: '25px',
                height: '25px',
                borderRadius: '50%',
                border: `2px solid ${categoryToColor[Category[category as keyof typeof Category] as unknown as Category]}`,
                backgroundColor: selectedCategories.includes(category) ? categoryToColor[Category[category as keyof typeof Category] as unknown as Category] : 'transparent',
                display: 'inline-block',
                marginRight: '10px'
              }}></span>
              <span>
                {category}
              </span>
            </label>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryFilter;
