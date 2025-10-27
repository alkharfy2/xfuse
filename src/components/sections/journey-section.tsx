"use client";
import { useState } from 'react';

const journeySteps = [
  { title: 'الوعي', description: 'اكتشاف العلامة التجارية عبر الإعلانات أو وسائل التواصل الاجتماعي.' },
  { title: 'الاهتمام', description: 'زيارة الموقع الإلكتروني أو التفاعل مع المحتوى.' },
  { title: 'التقييم', description: 'مقارنة المنتجات أو الخدمات.' },
  { title: 'اتخاذ القرار', description: 'إتمام عملية الشراء أو الاشتراك.' },
  { title: 'الاحتفاظ', description: 'التفاعل المستمر مع العلامة التجارية.' },
  { title: 'التوصية', description: 'مشاركة التجربة مع الآخرين.' },
];

const JourneyMap = () => {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <section className="journey-map">
      <div className="steps-container">
        {journeySteps.map((step, index) => (
          <div
            key={index}
            className={`step ${hoveredStep === index ? 'hovered' : ''}`}
            onMouseEnter={() => setHoveredStep(index)}
            onMouseLeave={() => setHoveredStep(null)}
          >
            <div className="circle">
              <span>{index + 1}</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
      <style jsx>{`
        .journey-map {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: #f9f9f9;
        }
        .steps-container {
          display: flex;
          justify-content: space-between;
          width: 100%;
          max-width: 1200px;
        }
        .step {
          text-align: center;
          transition: transform 0.3s ease;
        }
        .step.hovered {
          transform: scale(1.1);
        }
        .circle {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: #007bff;
          color: white;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 10px;
        }
        .circle span {
          font-size: 20px;
          font-weight: bold;
        }
        h3 {
          font-size: 18px;
          margin-bottom: 5px;
        }
        p {
          font-size: 14px;
          color: #555;
        }
        .step.hovered .circle {
          background: #28a745;
        }
      `}</style>
    </section>
  );
};

export default JourneyMap;
