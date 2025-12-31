import React from 'react';

interface AboutProps {
  onBack: () => void;
}

const About: React.FC<AboutProps> = ({ onBack }) => {
  return (
    <div className="about-container">
      <h2>What is ohno-tensor?</h2>
      
      <div className="about-content">
        <section>
          <h3>The Secret of AI</h3>
          <p>
            Have you ever wondered how computers learn to talk? They use something called 
            <strong> Machine Learning</strong>. It's like teaching a computer to recognize 
            patterns, just like you do!
          </p>
        </section>

        <section>
          <h3>What is a Tensor?</h3>
          <p>
            Imagine a giant tray of cupcakes. If you have one row of cupcakes, that's a list. 
            If you have many rows, that's a grid. In the world of computers, we call these 
            grids <strong>Matrices</strong> or <strong>Tensors</strong>.
          </p>
          <p>
            A Tensor is just a fancy way of saying "a big box of numbers." Computers use 
            these boxes to store everything they know!
          </p>
        </section>

        <section>
          <h3>How This Game Works</h3>
          <p>
            In this game, the words are hidden in a <strong>Matrix Grid</strong>. When an AI 
            tries to finish a sentence, it looks at a grid just like this one. It calculates 
            which word is most likely to come next. 
          </p>
          <p>
            When you turn on the <strong>Heatmap</strong>, you are seeing exactly what the 
            computer sees—a grid of possibilities!
          </p>
        </section>
      </div>

      <button onClick={onBack} className="back-button">Back to Game</button>
    </div>
  );
};

export default About;
