"use client";
import { motion } from 'framer-motion';
import { FaLightbulb, FaSearch, FaShoppingCart, FaHandshake, FaUsers, FaShareAlt } from 'react-icons/fa';

const journeySteps = [
  { title: 'الوعي', description: 'اكتشاف العلامة التجارية عبر الإعلانات أو وسائل التواصل الاجتماعي.', icon: <FaLightbulb /> },
  { title: 'الاهتمام', description: 'زيارة الموقع الإلكتروني أو التفاعل مع المحتوى.', icon: <FaSearch /> },
  { title: 'التقييم', description: 'مقارنة المنتجات أو الخدمات.', icon: <FaShoppingCart /> },
  { title: 'اتخاذ القرار', description: 'إتمام عملية الشراء أو الاشتراك.', icon: <FaHandshake /> },
  { title: 'الاحتفاظ', description: 'التفاعل المستمر مع العلامة التجارية.', icon: <FaUsers /> },
  { title: 'التوصية', description: 'مشاركة التجربة مع الآخرين.', icon: <FaShareAlt /> },
];

const JourneyMap = () => {
  return (
    <section className="journey-map">
      <div className="steps-container">
        {journeySteps.map((step, index) => (
          <motion.div
            key={index}
            className="step"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: index * 0.3 }}
          >
            <div className="circle">
              {step.icon}
            </div>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </motion.div>
        ))}
      </div>
      <style jsx>{`
        .journey-map {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
          background: linear-gradient(135deg, #f5a623, #f76c6c);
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
        .step:hover {
          transform: scale(1.1);
        }
        .circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: white;
          color: #f76c6c;
          display: flex;
          justify-content: center;
          align-items: center;
          margin-bottom: 10px;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        h3 {
          font-size: 18px;
          margin-bottom: 5px;
        }
        p {
          font-size: 14px;
          color: #555;
        }
        .step:hover .circle {
          background: #f76c6c;
          color: white;
        }
      `}</style>
    </section>
  );
};

export default JourneyMap;
