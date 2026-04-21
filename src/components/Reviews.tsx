import React, { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Star } from 'lucide-react';

const reviewsList = [
  { name: "Rahul Sharma", time: "2 months ago", stars: 5, guide: true, text: "Honestly one of the best gyms in Jodhpur. The equipment is well maintained and the coach really knows his stuff. I was a complete beginner and now I actually look forward to coming every day. 10/10 recommend.", color: "bg-blue-600" },
  { name: "Priya Rathore", time: "3 months ago", stars: 5, guide: false, text: "Finally found a gym where I feel comfortable as a woman. The environment is clean, professional, and the trainer gives proper attention. Lost 6kg in 2 months. Very happy with SD Fitness Club.", color: "bg-pink-600" },
  { name: "Vikram Singh", time: "1 month ago", stars: 5, guide: true, text: "Bhai the gym is solid. Equipment is all good quality, no broken machines lying around like other places. The trainer is strict but in the right way. If you're serious about fitness, this is your place in Jodhpur.", color: "bg-green-600" },
  { name: "Aakash Mehta", time: "5 months ago", stars: 5, guide: false, text: "Been going here for 4 months now. Strength has gone up significantly. The coach gave me a program that actually works. Space is good, never too crowded. Very satisfied.", color: "bg-purple-600" },
  { name: "Sunita Joshi", time: "2 months ago", stars: 5, guide: false, text: "I was very nervous to join a gym but the trainer here made it very easy to start. He explained everything step by step. The interiors are also very nice and clean. Feels premium for the price.", color: "bg-yellow-600" },
  { name: "Deepak Patel", time: "6 months ago", stars: 5, guide: true, text: "Best gym in this area no doubt. I've tried 3 other gyms in Jodhpur and nothing compares. The coach actually remembers your name and your targets. That personal touch makes all the difference.", color: "bg-indigo-600" },
  { name: "Neha Choudhary", time: "1 month ago", stars: 5, guide: false, text: "The gym is very well maintained and hygienic. Equipment is always clean. I love the morning sessions, very motivating atmosphere. Joined with my husband and we both are seeing results. 5 stars easily.", color: "bg-red-600" },
  { name: "Rohit Bishnoi", time: "4 months ago", stars: 5, guide: false, text: "Serious gym for serious people. The trainer doesn't let you slack off which I needed honestly. My posture has improved a lot in just 2 months. Worth every rupee.", color: "bg-teal-600" },
  { name: "Kavita Sharma", time: "3 months ago", stars: 4, guide: false, text: "Overall good experience. Equipment is good, trainer is knowledgeable. Only thing is parking can be a bit tricky in peak hours but the gym itself is excellent. Would definitely recommend.", color: "bg-orange-600" },
  { name: "Arjun Rathod", time: "2 weeks ago", stars: 5, guide: false, text: "Just joined last month but already feeling the difference. The coach made a custom plan for me based on my body type and goals. Never had that kind of attention at any gym before. Very impressed.", color: "bg-cyan-600" },
  { name: "Meena Suthar", time: "5 months ago", stars: 5, guide: true, text: "I was looking for a gym specifically for weight loss and this place delivered. The trainer understood my goals and didn't just give me generic advice. Down 8kg in 3 months and still going strong. SD Fitness Club is the real deal.", color: "bg-rose-600" },
  { name: "Sanjay Verma", time: "7 months ago", stars: 5, guide: false, text: "Been training here since they opened. The growth in the gym itself and in my fitness has been incredible. Equipment keeps getting upgraded, coaching keeps getting better. Loyal member for life.", color: "bg-emerald-600" },
  { name: "Pooja Rajput", time: "1 month ago", stars: 5, guide: false, text: "Clean, well-lit, and the music is always on point 😄 I love the vibe here. The trainer is always positive and encouraging. Best decision I made was joining SD Fitness Club.", color: "bg-fuchsia-600" },
  { name: "Manish Chouhan", time: "3 months ago", stars: 5, guide: false, text: "Finally a gym with proper free weights area. Benches, barbells, dumbbells all in good condition. For anyone serious about strength training this is the place. The coach knows programming properly.", color: "bg-sky-600" },
  { name: "Ritika Solanki", time: "2 months ago", stars: 5, guide: false, text: "Joined after my doctor told me to start exercising. The trainer here was very patient with me and gave me a safe beginner program. No injuries, great progress. I feel so much healthier now.", color: "bg-lime-600" },
  { name: "Kartik Bhati", time: "6 months ago", stars: 5, guide: true, text: "Top gym in Jodhpur area. Machines are maintained properly, floor is clean, changing room is decent. The coach is the main reason I stay — genuinely cares about member progress. Highly recommend.", color: "bg-violet-600" },
  { name: "Anita Mathur", time: "4 months ago", stars: 4, guide: false, text: "Good gym with good equipment. I appreciate that it's never extremely crowded. The trainer is very helpful and explains everything clearly. My flexibility and strength both improved a lot.", color: "bg-stone-600" },
  { name: "Suresh Kumawat", time: "1 month ago", stars: 5, guide: false, text: "Tried many gyms in Jodhpur. This one stands out because of the quality of coaching. The trainer actually tracks your progress and adjusts the program. Results speak for themselves.", color: "bg-amber-600" },
  { name: "Divya Singhvi", time: "3 months ago", stars: 5, guide: false, text: "Such a great environment to train in. The gym feels motivating the moment you walk in. Coach is strict but fair. I've gotten stronger and more confident in just 10 weeks. Love SD Fitness Club!", color: "bg-blue-500" },
  { name: "Harish Nayak", time: "2 months ago", stars: 5, guide: false, text: "Perfect gym for working professionals. The early morning 5am opening is a lifesaver. Equipment is always ready, no waiting around. The coach gives you a structured plan so every minute is productive. Highly recommended.", color: "bg-slate-600" }
];

export const Reviews = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-10%" });

  // For mobile, it's auto scrolling or purely horizontal. We'll use a CSS column layout for desktop masonry.
  return (
    <section id="reviews" className="py-24 bg-bg-primary overflow-hidden" ref={ref}>
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-5xl md:text-7xl font-bebas text-white">WHAT OUR MEMBERS SAY</h2>
        <div className="flex items-center justify-center gap-2 mt-4 text-gold">
          {Array(5).fill(0).map((_, i) => (
             <Star key={i} className="w-5 h-5 fill-current" />
          ))}
          <span className="text-white ml-2 font-inter text-sm">4.9 out of 5 — Based on 200+ Google Reviews</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviewsList.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: (Math.random() * 0.5) }} // Random delay for masonry stagger effect
              className="break-inside-avoid bg-bg-card border border-border p-6 rounded-sm hover:border-gold/30 transition-colors"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${review.color}`}>
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white font-inter font-medium text-sm leading-tight">{review.name}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      {review.guide && <span className="text-xs text-text-muted">Local Guide</span>}
                      {review.guide && <span className="text-xs text-text-muted">•</span>}
                      <span className="text-xs text-text-muted">{review.time}</span>
                    </div>
                  </div>
                </div>
                {/* Google Logo Placeholder - Using text for now as SVG might be complex, or simple stylized text */}
                <div className="w-5 h-5 bg-white rounded-full flex items-center justify-center text-[10px] font-bold text-blue-600">G</div>
              </div>
              
              <div className="flex gap-1 mb-3">
                {Array(5).fill(0).map((_, idx) => (
                  <Star key={idx} className={`w-4 h-4 ${idx < review.stars ? 'fill-gold text-gold' : 'fill-transparent text-text-muted'}`} />
                ))}
              </div>

              <p className="text-text-muted font-inter text-sm leading-relaxed">{review.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
