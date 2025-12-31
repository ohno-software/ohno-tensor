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
            A <strong>Tensor</strong> is a mathematical structure used to organize data. 
            While a simple list is one-dimensional, a <strong>Matrix</strong> or Tensor 
            organizes information into grids of rows and columns.
          </p>
          <p>
            In modern computing, Tensors are the primary way systems store and process 
            complex patterns. They allow computers to look at many different possibilities 
            all at once.
          </p>
        </section>

        <section>
          <h3>How This Game Works</h3>
          <p>
            When an AI predicts the next word in a sentence, it processes a matrix of 
            probabilities. It calculates which word has the highest mathematical 
            likelihood of appearing next.
          </p>
          <p>
            In <strong>ohno-tensor</strong>, we've removed the computer's decision-making. 
            Instead, we're using <strong>REAL intelligence—YOUR intelligence</strong>. 
            You are the engine completing the pattern.
          </p>
          <p>
            When you enable the <strong>Heatmap</strong>, you see the same grid of 
            probabilities an AI would use, but, this time, YOU make the final choice.
          </p>
        </section>
      </div>

      <button onClick={onBack} className="back-button">Back to Game</button>
    </div>
  );
};

export default About;
