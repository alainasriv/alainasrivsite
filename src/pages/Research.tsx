import { motion } from 'framer-motion';
import Layout from '@/components/Layout';
import ResearchItem from '@/components/ResearchAccordion';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { 
      duration: 0.6,
      ease: "easeOut"
    }
  }
};

const Research = () => {
  return (
    <Layout>
      <div className="py-8 md:py-16">
        <motion.div
          className="flex flex-col md:flex-row gap-12 md:gap-16"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.2
              }
            }
          }}
        >
          <motion.div 
            className="w-full md:w-2/5"
            variants={fadeIn}
          >
            <h1 className="text-4xl md:text-5xl font-display text-navy mb-4">Research Interests</h1>
            <h2 className="text-lg md:text-xl leading-relaxed mb-8">
              The broader goal: study human <strong>connection</strong>.
            </h2>
            <h2 className="text-lg md:text-xl leading-relaxed mb-8">
              How I want to approach that goal: study how cognition and affect updates around <strong>interaction</strong>.
            </h2>
          </motion.div>
          
          <motion.div 
            className="w-full md:w-3/5"
            variants={fadeIn}
          >
            <div className="space-y-2">
              
              <ResearchItem title="Pre" defaultOpen={false}>
                <div className="prose prose-lg max-w-none">
                  <p className="text-base md:text-lg mb-4">
                    What do people believe or expect from an interaction before it starts? Why do people choose to interact at all?
                  </p>
                </div>
              </ResearchItem>

              <ResearchItem title="During">
                <div className="prose prose-lg max-w-none">
                  <p className="text-base md:text-lg mb-4">
                    What linguistic or behavioral mechanisms contribute to people feeling emotionally connected during an interaction? How accurately do people read and anticipate a partner's emotional changes in real time?
                  </p>
                </div>
              </ResearchItem>
              
              <ResearchItem title="Post">
                <div className="prose prose-lg max-w-none">
                  <p className="text-base md:text-lg mb-4">
                    What aspects of the interaction were most important in forming post-interaction emotions and judgments? How do those judgments change what people expect from their next interaction?
                  </p>
                </div>
              </ResearchItem>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
};

export default Research;