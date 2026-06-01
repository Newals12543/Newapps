'use client';
import { useState, useEffect } from 'react';
import questions from '../data/questions.json';

export default function Home() {
  const [userName, setUserName] = useState('');
    const [isStarted, setIsStarted] = useState(false);
      const [currentIndex, setCurrentIndex] = useState(0);

        useEffect(() => {
            const savedName = localStorage.getItem('userName');
                if (savedName) {
                      setUserName(savedName);
                            setIsStarted(true);
                                }
                                  }, []);

                                    const startQuiz = () => {
                                        localStorage.setItem('userName', userName);
                                            setIsStarted(true);
                                              };

                                                if (!isStarted) {
                                                    return (
                                                          <div style={{ padding: '20px', textAlign: 'center' }}>
                                                                  <h1>بیوشیمی‌سنج</h1>
                                                                          <input 
                                                                                    placeholder="نام خود را وارد کنید" 
                                                                                              value={userName} 
                                                                                                        onChange={(e) => setUserName(e.target.value)} 
                                                                                                                />
                                                                                                                        <button onClick={startQuiz}>شروع</button>
                                                                                                                              </div>
                                                                                                                                  );
                                                                                                                                    }

                                                                                                                                      const q = questions[currentIndex];
                                                                                                                                        return (
                                                                                                                                            <div style={{ padding: '20px' }}>
                                                                                                                                                  <h3>سوال {currentIndex + 1} از {questions.length}</h3>
                                                                                                                                                        <p>{q.question}</p>
                                                                                                                                                              {q.options.map((opt, i) => (
                                                                                                                                                                      <button key={i} onClick={() => setCurrentIndex(currentIndex + 1)}>
                                                                                                                                                                                {opt}
                                                                                                                                                                                        </button>
                                                                                                                                                                                              ))}
                                                                                                                                                                                                  </div>
                                                                                                                                                                                                    );
                                                                                                                                                                                                    }
                                                                                                                                                                                                    