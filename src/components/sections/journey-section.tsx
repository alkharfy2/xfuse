"use client";
import { motion } from 'framer-motion';
import { FaRegLightbulb, FaSearch, FaCartPlus, FaHandshake, FaUsers, FaShareAlt } from 'react-icons/fa';

const journeySteps = [
  { title: 'شخص غريب', description: 'اكتشاف العلامة التجارية أو المنتج لأول مرة.', icon: <FaRegLightbulb /> },
  { title: 'زائر', description: 'التفاعل مع الموقع الإلكتروني أو المحتوى.', icon: <FaSearch /> },
  { title: 'عميل محتمل', description: 'إظهار الاهتمام واستكشاف الخيارات المتاحة.', icon: <FaCartPlus /> },
  { title: 'اتخاذ القرار', description: 'اتخاذ قرار شراء أو الاشتراك في الخدمة.', icon: <FaHandshake /> },
  { title: 'عميل فعال', description: 'إتمام عملية الشراء أو الاشتراك بنجاح.', icon: <FaUsers /> },
  { title: 'عميل له ولاء', description: 'العميل يوصي الآخرين ويعود للشراء مرة أخرى.', icon: <FaShareAlt /> },
];

const JourneyMap = () => {
  return (
    <section className="journey-map">
      <div className="steps-container">
        {journeySteps.map((step, index) => (
          <motion.div
            key={index}
            className="step"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.3 }}
            whileHover={{ scale: 1.1, rotate: 5 }} // تأثير عند التمرير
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
          background: linear-gradient(135deg, #5A6BFF, #FF6D6D);
        }
        .steps-container {
          display: flex;
          justify-content: space-evenly;
          width: 100%;
          max-width: 1200px;
        }
        .step {
          text-align: center;
          transition: transform 0.3s ease;
        }
        .step:hover {
          transform: scale(1.1);
          box-shadow: 0 8px 15px rgba(0, 0, 0, 0.1); /* تأثير الظل عند التمرير */
        }
        .circle {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          background: white;
          color: #FF6D6D;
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
          background: #FF6D6D;
          color: white;
        }
      `}</style>
    </section>
  );
};

export default JourneyMap;
